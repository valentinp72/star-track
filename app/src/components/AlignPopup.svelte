<!-- Alignment: pick a star (or the Moon), bring it into the eyepiece (by goto once
     the mount has a first star, by eye before), centre it with the joystick, add it.
     The mount then tracks it: with one object only, that is already a rough
     alignment to work with. -->
<script>
  import { untrack } from 'svelte';
  import {
    Popup, Page, Navbar, Link, Block, BlockTitle, BlockFooter, Button, List, ListItem, Dialog, DialogButton,
  } from 'konsta/svelte';
  import JogPad from './JogPad.svelte';
  import FinderPopup from './FinderPopup.svelte';
  import { candidates, whereToLook } from '../lib/align.js';
  import { apparent, horizon } from '../lib/sky.js';
  import { fromLandmark, inSentence, landmark } from '../lib/find.js';
  import { formatAngle, formatDeg } from '../lib/format.js';
  import { explain } from '../lib/errors.js';
  import { ui } from '../lib/ui.svelte.js';

  let { mount, targets, opened = $bindable(false) } = $props();

  const st = $derived(mount.status);
  const aligned = $derived(!!st?.aligned);
  let used = $state([]); // align_list: [{name, ra, dec, err}]
  let index = $state(0); // align_list's alt_index: the altitude counter's reading with the tube square to the base
  let picked = $state(null); // a candidate
  let busy = $state(false);
  let confirmClear = $state(false);
  let finderOpen = $state(false);
  let now = $state(Date.now());

  async function refresh() {
    now = mount.now();
    try {
      const r = await mount.send('align_list');
      used = r.stars ?? [];
      index = r.alt_index ?? 0;
    } catch {
      used = [];
      index = 0;
    }
  }

  // On opening, and every 30 s while open (the stars move).
  $effect(() => {
    if (!opened) return;
    untrack(refresh);
    const t = setInterval(() => (now = mount.now()), 30000);
    return () => clearInterval(t);
  });

  // Twelve stars and the Moon: first when nothing is aligned yet (it may be the
  // only thing in view), last after that (the stars are more exact).
  const list = $derived.by(() => {
    if (!opened || !mount.site) return [];
    const all = candidates(now, mount.site, used);
    const starRows = all.filter((c) => !c.rough).slice(0, 12).map((c, i) => ({ ...c, note: i < 3 ? 'Suggested' : '' }));
    const moonRow = all.filter((c) => c.rough).map((c) => ({ ...c, note: 'Rough' }));
    return used.length ? [...starRows, ...moonRow] : [...moonRow, ...starRows];
  });
  const rms = $derived.by(() => {
    if (used.length < 3) return null;
    return Math.sqrt(used.reduce((s, u) => s + u.err * u.err, 0) / used.length);
  });

  // Where the picked star is now (it moves while you centre it).
  let tick = $state(0);
  $effect(() => {
    if (!picked) return;
    const t = setInterval(() => tick++, 2000);
    return () => clearInterval(t);
  });
  const pickedNow = $derived.by(() => {
    tick;
    if (!picked || !mount.site) return null;
    const utc = mount.now();
    const p = apparent(picked.o, utc, mount.site);
    const h = horizon(p.ra, p.dec, utc, mount.site);
    const mark = landmark(picked.o, h, utc, mount.site);
    return { ...p, ...h, from: mark ? fromLandmark(h, mark) : '' };
  });

  async function goto() {
    busy = true;
    try {
      await targets.goto(picked.o, { track: true });
    } catch (e) {
      ui.showAlert(`Go to ${picked.o.title}`, explain(e));
    } finally {
      busy = false;
    }
  }

  async function add() {
    busy = true;
    const o = picked.o;
    const p = apparent(o, mount.now(), mount.site);
    try {
      const r = await mount.send('align_add', { ra: p.ra, dec: p.dec, name: o.title });
      picked = null;
      await track(o, `Aligned on ${inSentence(o.title)}${r.n >= 3 ? ` · fit ${formatAngle(r.rms)}` : ''}`);
      await refresh();
    } catch (e) {
      ui.showAlert(o.title, explain(e));
    } finally {
      busy = false;
    }
  }

  // Keeps the object just added in the eyepiece. If the mount was following
  // another one (jogged here from it), it would otherwise go back to that one.
  async function track(o, done) {
    try {
      await targets.goto(o, { track: true });
      ui.showToast(`${done}, tracking it`);
    } catch (e) {
      ui.showAlert(done, `The mount cannot track it: ${explain(e)}`);
    }
  }

  async function clearAll() {
    confirmClear = false;
    try {
      await mount.send('align_clear');
      await refresh();
    } catch (e) {
      ui.showAlert('Clear the alignment', explain(e));
    }
  }

  function pick(c) {
    picked = c;
    document.querySelector('.align-page')?.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<Popup {opened} onBackdropClick={() => (opened = false)}>
  <Page class="align-page">
    <Navbar title="Alignment">
      {#snippet right()}
        <Link onClick={() => (opened = false)}>Done</Link>
      {/snippet}
    </Navbar>

    <Block strong inset class="text-center">
      {#if used.length === 0}
        <p class="font-semibold">Not aligned</p>
        <p class="mt-1 text-sm opacity-70">One object, even the Moon, is enough to track it roughly. Two stars far apart for an exact pointing, a third to check it.</p>
      {:else}
        <p class="font-semibold">{used.length === 1 ? `Rough: on ${inSentence(used[0].name || 'one star')} only` : `${used.length} stars`}{rms != null ? ` · fit ${formatAngle(rms)}` : ''}</p>
        <p class="mt-1 text-sm opacity-70">
          {used.length === 1 ? 'Tracks it, and finds objects near it roughly. For exact pointing, add a star far from it and at another height.' : used.length === 2 ? 'A third star checks the fit.' : 'Aligned.'}
        </p>
        {#if Math.abs(index) >= 0.1}
          <!-- index < 0: the counter read less than the true altitude, the tube was up at power-on -->
          <p class="mt-1 text-sm opacity-70">
            The tube was {formatDeg(Math.abs(index))} {index < 0 ? 'above' : 'below'} level at power-on.
          </p>
        {/if}
      {/if}
    </Block>

    {#if picked}
      <BlockTitle>{picked.o.title}</BlockTitle>
      <Block strong inset class="space-y-4">
        {#if pickedNow}
          <div class="text-center">
            <p>{whereToLook(pickedNow.alt, pickedNow.az)}</p>
            {#if pickedNow.from}<p class="text-sm opacity-70">{pickedNow.from}</p>{/if}
          </div>
        {/if}
        {#if aligned}
          <Button rounded tonal disabled={busy || !mount.connected} onClick={goto}>Go to {picked.o.title}</Button>
        {:else}
          <Button rounded tonal onClick={() => (finderOpen = true)}>Where to look</Button>
          <p class="text-center text-sm opacity-70">
            Point the tube at it with the joystick{st?.pos?.alt != null
              ? `: the tube is ${formatDeg(st.pos.alt, 0)} up now, if it was level at power-on`
              : ''}.
          </p>
        {/if}
        <JogPad {mount} size={200} />
        <Button large rounded disabled={busy || !mount.connected} onClick={add}>Centred: align on it</Button>
        <Button clear small onClick={() => (picked = null)}>Another star</Button>
      </Block>
    {/if}

    {#if !mount.site}
      <Block class="text-center text-sm opacity-70">The mount does not know its site: set it in Setup.</Block>
    {:else if list.length === 0}
      <Block class="text-center text-sm opacity-70">No bright star between 15° and 70° altitude now, and no Moon.</Block>
    {:else}
      <BlockTitle>{picked ? 'Other stars' : 'Pick a star'}</BlockTitle>
      <List strong inset>
        {#each list as c (c.o.key)}
          <ListItem
            link
            title={c.o.title}
            subtitle={whereToLook(c.alt, c.az)}
            after={c.note}
            class={picked?.o.key === c.o.key ? 'font-semibold' : ''}
            onClick={() => pick(c)}
          />
        {/each}
      </List>
    {/if}

    {#if used.length}
      <BlockTitle>Stars used</BlockTitle>
      <List strong inset>
        {#each used as u (u.name + u.ra)}
          <ListItem title={u.name} after={used.length >= 3 ? formatAngle(u.err) : ''} />
        {/each}
      </List>
      <BlockFooter>
        {used.length >= 3 ? 'The error of each star against the fit. ' : ''}A star centred again replaces the one near it.
      </BlockFooter>
      <Block>
        <Button clear class="text-red-500!" onClick={() => (confirmClear = true)}>Clear the alignment</Button>
      </Block>
    {/if}
    <div class="h-[calc(var(--k-safe-area-bottom)+24px)]"></div>
  </Page>
</Popup>

<FinderPopup {mount} obj={picked?.o} bind:opened={finderOpen} />

<Dialog opened={confirmClear} onBackdropClick={() => (confirmClear = false)}>
  {#snippet title()}Clear the alignment?{/snippet}
  All the alignment stars are removed: gotos need a new alignment.
  {#snippet buttons()}
    <DialogButton onClick={() => (confirmClear = false)}>Cancel</DialogButton>
    <DialogButton strong class="text-red-500!" onClick={clearAll}>Clear</DialogButton>
  {/snippet}
</Dialog>
