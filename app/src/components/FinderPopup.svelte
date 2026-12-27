<!-- Where to look for an object by eye: the sky as seen facing it, from the
     horizon up, with the bright stars, the planets and the Moon. The page has no
     access to the phone's compass (it needs HTTPS), so the view does not turn with
     the phone: drag to look around. -->
<script>
  import { untrack } from 'svelte';
  import { Popup, Page, Navbar, Link, Block, Button } from 'konsta/svelte';
  import { bodies, stars } from '../lib/catalog.js';
  import { apparent, horizon, quickHorizon } from '../lib/sky.js';
  import { fromLandmark, landmark, project } from '../lib/find.js';
  import { whereToLook } from '../lib/align.js';

  let { mount, obj, opened = $bindable(false) } = $props();

  const D = Math.PI / 180;
  const ASPECT = 1.2; // height / width
  const HALF_WIDTH = 2 * Math.tan((45 * D) / 2); // 90° across
  const STAR_MAG = 3.5; // what the eye sees from a village
  const COLORS = { Sun: '#f5c518', Moon: '#e3e6ee', Mars: '#e2704a', Jupiter: '#e6c9a0', Saturn: '#e3cf8f' };
  const POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const skyStars = stars.filter((s) => s.mag <= STAR_MAG);

  let canvas = $state();
  let width = $state(0);
  let view = $state(null); // {alt, az}: the middle of the picture

  // Everything's place now, every 10 s while open.
  let sky = $state.raw(null);
  function compute() {
    const site = mount.site;
    if (!obj || !site) return (sky = null);
    const utc = mount.now();
    const at = (o) => {
      const p = apparent(o, utc, site);
      return { o, ...horizon(p.ra, p.dec, utc, site) };
    };
    const q = quickHorizon(utc, site);
    const pos = at(obj);
    sky = {
      pos,
      mark: landmark(obj, pos, utc, site),
      stars: skyStars.map((o) => ({ o, ...q(o.ra, o.dec) })).filter((p) => p.alt > 0),
      bodies: bodies.map(at).filter((p) => p.alt > 0 && !['Uranus', 'Neptune'].includes(p.o.body)),
    };
  }
  $effect(() => {
    if (!opened || !obj || !mount.site) return;
    untrack(() => {
      compute();
      // The horizon stays in the picture, whatever the object's altitude.
      view = sky && { alt: Math.max(28, Math.min(44, sky.pos.alt)), az: sky.pos.az };
    });
    const t = setInterval(compute, 10000);
    return () => clearInterval(t);
  });

  $effect(() => {
    if (canvas && sky && view && width) draw();
  });

  function draw() {
    const dpr = window.devicePixelRatio || 1;
    const w = width;
    const h = Math.round(width * ASPECT);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const scale = w / 2 / HALF_WIDTH;
    const P = (alt, az) => {
      const p = project(alt, az, view.alt, view.az);
      return p && [w / 2 + p[0] * scale, h / 2 - p[1] * scale];
    };
    const inside = (p, m = 0) => p && p[0] > -m && p[0] < w + m && p[1] > -m && p[1] < h + m;
    const circle = (x, y, r) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
    };
    // A line of constant altitude, across the picture.
    const altLine = (alt) => {
      ctx.beginPath();
      let on = false;
      for (let d = -100; d <= 100; d += 2) {
        const p = P(alt, view.az + d);
        if (!p) {
          on = false;
          continue;
        }
        if (on) ctx.lineTo(...p);
        else ctx.moveTo(...p);
        on = true;
      }
    };

    ctx.fillStyle = '#0a1022';
    ctx.fillRect(0, 0, w, h);
    ctx.font = '11px -apple-system, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 1;

    // Altitude lines every 10° (a fist), stronger and labelled every 30°.
    for (let a = 10; a < 90; a += 10) {
      ctx.strokeStyle = a % 30 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.2)';
      altLine(a);
      ctx.stroke();
      const p = P(a, view.az - 36);
      if (a % 30 === 0 && inside(p)) {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillText(`${a}°`, Math.max(4, p[0]), p[1] - 8);
      }
    }

    // The ground.
    altLine(0);
    ctx.lineTo(w + 9999, h + 9999);
    ctx.lineTo(-9999, h + 9999);
    ctx.closePath();
    ctx.fillStyle = '#15130f';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    altLine(0);
    ctx.stroke();

    // Labels keep clear of each other: the first drawn wins.
    const placed = [];
    const label = (text, x, y, color, force = false) => {
      const lw = ctx.measureText(text).width;
      if (x + lw > w - 2) x -= lw + 16;
      const b = [x - 2, y - 7, x + lw + 2, y + 7];
      if (!force && placed.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) return;
      placed.push(b);
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
    };

    // The object: a ring, and a line down to the horizon with its direction.
    const { pos } = sky;
    const c = P(pos.alt, pos.az);
    const foot = P(0, pos.az);
    if (c && foot) {
      ctx.strokeStyle = 'rgba(255,176,46,0.5)';
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      for (let a = 0; a <= pos.alt; a += 2) ctx.lineTo(...P(a, pos.az));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (inside(c, 10)) {
      ctx.strokeStyle = '#ffb02e';
      ctx.lineWidth = 2;
      circle(c[0], c[1], 13);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.font = '600 14px -apple-system, system-ui, sans-serif';
      label(obj.title, c[0] + 18, c[1], '#ffb02e', true);
      ctx.font = '11px -apple-system, system-ui, sans-serif';
    }

    for (const p of sky.bodies) {
      const q = P(p.alt, p.az);
      if (!inside(q)) continue;
      ctx.fillStyle = COLORS[p.o.body] ?? '#f3e7c0';
      circle(q[0], q[1], p.o.body === 'Moon' || p.o.body === 'Sun' ? 7 : 3.5);
      ctx.fill();
      if (p.o.key !== obj.key) label(p.o.title, q[0] + 11, q[1], ctx.fillStyle);
    }
    for (const p of sky.stars) {
      const q = P(p.alt, p.az);
      if (!inside(q)) continue;
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = Math.min(1, 0.45 + (STAR_MAG - p.o.mag) * 0.25);
      circle(q[0], q[1], Math.max(0.9, (4.6 - p.o.mag) * 0.65));
      ctx.fill();
      ctx.globalAlpha = 1;
      if (p.o.name && p.o.mag <= 1.7 && p.o.key !== obj.key) label(p.o.name, q[0] + 7, q[1], 'rgba(255,255,255,0.65)');
    }
    if (inside(c, 10) && !obj.body) {
      ctx.fillStyle = '#ffb02e';
      circle(c[0], c[1], 2);
      ctx.fill();
    }

    // The compass points, on the ground.
    ctx.font = '600 14px -apple-system, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    POINTS.forEach((name, i) => {
      const p = P(0, i * 45);
      if (inside(p, -8)) ctx.fillText(name, p[0], Math.min(h - 10, p[1] + 14));
    });
    ctx.textAlign = 'left';
  }

  // Drag to look around.
  let drag = null;
  function down(e) {
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ...view };
  }
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    const perPx = HALF_WIDTH / D / (width / 2);
    view = {
      alt: Math.max(10, Math.min(80, drag.alt + (e.clientY - drag.y) * perPx)),
      az: (drag.az - ((e.clientX - drag.x) * perPx) / Math.cos(drag.alt * D) + 720) % 360,
    };
  }
  const up = () => (drag = null);
</script>

<Popup {opened} onBackdropClick={() => (opened = false)}>
  <Page>
    <Navbar title="Where to look">
      {#snippet right()}
        <Link onClick={() => (opened = false)}>Done</Link>
      {/snippet}
    </Navbar>
    {#if opened && sky}
      {#if sky.pos.alt > 0}
        <Block class="my-3! text-center">
          <p class="text-lg font-semibold">{whereToLook(sky.pos.alt, sky.pos.az)}</p>
          {#if sky.mark}<p class="mt-0.5 opacity-70">{fromLandmark(sky.pos, sky.mark)}</p>{/if}
        </Block>
      {:else}
        <Block class="my-3! text-center"><p class="text-lg font-semibold">Below the horizon now</p></Block>
      {/if}
      <div class="mx-4 overflow-hidden rounded-3xl" bind:clientWidth={width}>
        <canvas
          bind:this={canvas}
          class="block touch-none"
          style="width:{width}px;height:{Math.round(width * ASPECT)}px"
          onpointerdown={down}
          onpointermove={move}
          onpointerup={up}
          onpointercancel={up}
        ></canvas>
      </div>
      <Block class="my-3! text-[13px] leading-snug opacity-70">
        The sky as you face it. Drag to look around. A fist at arm's length covers about 10°, one step between the
        lines. To find the direction, open the iPhone's Compass app and turn to {Math.round(sky.pos.az) % 360}°, a few metres away from
        the mount's metal and motors.
      </Block>
    {/if}
    <Block class="my-3!">
      <Button large rounded tonal onClick={() => (opened = false)}>Close</Button>
    </Block>
    <div class="h-[calc(var(--k-safe-area-bottom)+24px)]"></div>
  </Page>
</Popup>
