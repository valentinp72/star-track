# Phone app

The web app that drives the mount from an iPhone. The mount serves it over its own
Wi-Fi access point at `http://192.168.4.1/`, and it is added to the home screen
with Safari's *Share → Add to Home Screen*, so it opens full screen like an app.
It speaks the protocol of [`docs/protocol.md`](../docs/protocol.md) on a
WebSocket at `/ws`. Design choices: [Phone interface](../docs/architecture.md#phone-interface).

<p>
  <img src="screenshots/sky.png" width="200" alt="Sky tab: the sky chart with the telescope on M 31, tracking">
  <img src="screenshots/objects.png" width="200" alt="Objects tab: the objects up now, with their altitudes">
  <img src="screenshots/object.png" width="200" alt="M 31's sheet: picture, summary and goto buttons">
  <img src="screenshots/control.png" width="200" alt="Control tab: joystick, speed, Stop, tracking and alignment">
</p>

Sky, Objects, an object's sheet and Control, in the simulator at iPhone size
(dark appearance).

Status: complete for the mount's protocol: the connection and the mount's
status, the catalogue with goto and tracking (Moon and planets by position
tables), solar mode, sites (saved on the phone), the joystick with Stop,
tracking and park, the way back after the E-stop, the alignment and sync, the
sky chart, the mount's settings. Planned later: satellites (see
[Later](../docs/architecture.md#later)).

## Libraries

| Library | Use |
| --- | --- |
| [Svelte](https://svelte.dev) 5 | Components and reactive state. Compiled, no runtime framework to load. |
| [Konsta UI](https://konstaui.com) 5 | iOS-style components (navigation bar, tab bar, lists, segmented controls, sheets), on Tailwind CSS 4. |
| [Astronomy Engine](https://github.com/cosinekitty/astronomy) | Sun, Moon and planet positions; precession, nutation and aberration of the catalogue's J2000 positions; rise and set times. |
| [Vite](https://vite.dev) | Development server and build. |
| [Vitest](https://vitest.dev), [happy-dom](https://github.com/capricorn86/happy-dom) | Tests of the logic, in a browser-like environment (Svelte's effects only run in its browser build). |

All MIT licensed. Versions are pinned in `package.json`.

The catalogue (`src/data/catalog.json`) comes from the HYG star database and
OpenNGC, both CC BY-SA 4.0, with each object's English Wikipedia article. The
object sheet shows a picture and a short summary for about 60 objects, from
Wikimedia Commons (each picture with its author and licence) and Wikipedia
(CC BY-SA 4.0): see [`src/data/README.md`](src/data/README.md).

## Develop

Needs Node.js 24 (`.nvmrc`; with nvm: `nvm install` then `nvm use` in this folder).

```sh
npm install
npm run dev      # development server on port 5173, reloads on every change
npm test         # tests
npm run build    # the app in dist/, as the mount and the simulator serve it
npm run size     # build, then the size of each file gzipped (budget 4 MB)
```

`npm run dev` needs a running simulator ([`firmware/sim/`](../firmware/sim/)): it
forwards the WebSocket to `localhost:8080`, or to another one with
`SIM=localhost:8090 npm run dev`. Open <http://localhost:5173/>.

On the iPhone, on the same network as the PC: open `http://<the PC's address>:5173/`
in Safari. The development server listens on every interface for this; the
simulator itself can stay local.

Without the development server, the simulator serves the last build at
<http://localhost:8080/> (and at `http://<the PC's address>:8080/` with `--any`).

## Layout

| Path | What it is |
| --- | --- |
| `src/App.svelte` | The tab bar (Sky, Objects, Control, Setup), the navigation bar with the mount's mode, the banners. |
| `src/lib/mount.svelte.js` | The connection: `hello` and `set_time` on each connection, replies matched to commands, reconnection, a dead link detected after 3 s without a message. In the simulator, it polls `status` instead of the stream (the simulated clock may run 1000 times faster). |
| `src/lib/sky.js` | Astronomy Engine: positions of date as the protocol wants them (topocentric, apparent), alt/az, the `track_table` points, rise and set. |
| `src/lib/catalog.js` | The objects: Sun, Moon and planets; 549 deep-sky objects (all Messier, NGC/IC to magnitude 10); 1637 stars to magnitude 5. Search without spaces, case or accents. |
| `src/lib/targets.svelte.js` | Sends gotos: fixed objects as RA/Dec of date, the Moon and planets as a table of positions every 10 minutes for 6 hours, renewed 1 hour before it ends; the Sun with `sun: true`. |
| `src/lib/jog.js` | The joystick's `jog` messages: every 100 ms while held (the mount stops by itself 200 ms after the last), `0, 0` at once on release; Fine, Medium, Fast scale the deflection by 0.3, 0.6, 1. |
| `src/lib/align.js` | Suggested alignment stars: bright, 15° to 70° up, far from the stars already used. The Moon too (5° to 75° up), marked as rough. |
| `src/lib/find.js` | Finding an object by eye: where it is from the Moon or a bright star ("25° left of the Moon, 12° higher"), and the projection of the *Where to look* view. |
| `src/lib/errors.js` | A sentence for each refusal from the mount. |
| `src/lib/appearance.svelte.js` | Auto (follows the phone), dark, or night (red). Kept in the phone's storage. |
| `src/lib/format.js` | Text for coordinates, times and modes. |
| `src/components/SkyChart.svelte` | The sky chart: stereographic, zenith in the middle, north up and east left. Stars to magnitude 5, deep-sky objects, Sun (with its keep-out zone), Moon and planets, alignment stars, the telescope and its target. Pinch, drag, tap. Positions every 5 s; labels placed by importance without overlaps. |
| `src/components/AlignPopup.svelte` | The alignment. The mount tracks each object once it is added, so one object (the Moon through clouds) is enough for rough tracking. |
| `src/components/FinderPopup.svelte` | *Where to look*: the sky as seen facing an object, from the horizon up, with the bright stars, the planets and the Moon. Drag to look around. Works before any alignment. |
| `src/tabs/` | One component per tab. |
| `src/components/` | Pieces shared by the tabs. |
| `src/data/` | The catalogue, generated by `scripts/build-catalog.mjs`. |
| `src/components/SettingsPopup.svelte` | The mount's settings (`get_config`, `set_config` with the changed keys only), "park where the tube is now", "the tube is level now" (`set_alt_zero`). |
| `src/lib/sites.svelte.js` | Sites saved on the phone, by name. |
| `public/` | Files copied as they are: the web manifest and the icons. |
| `icons/icon.svg` | The icon's source. `public/apple-touch-icon.png` (180 px, iOS) and `icon-192.png` (the manifest) are renderings of it. |
| `screenshots/` | The pictures above, taken from the simulator. |
| `scripts/size.mjs` | The size check of `npm run size`. |
| `scripts/build-pictures.mjs` | The object pictures (`public/img/`) and `src/data/pictures.json`: see [`src/data/README.md`](src/data/README.md). |

## Notes for iOS

- Plain HTTP (the mount has no certificate): no service worker, no geolocation,
  no screen wake lock, no compass or tilt sensor (iOS gives `deviceorientation` to
  HTTPS pages only). The app is always loaded from the mount, the phone sends its
  clock, and the site comes from the GPS or a saved site. *Where to look* gives the
  bearing to use in the iPhone's Compass app.
- iOS suspends a page in the background and may drop its socket without telling
  it. When the app comes back to the foreground it checks the link, reconnects if
  needed and sends its clock again.
- The home-screen app keeps its own storage, apart from Safari's.
- In the home-screen app, iOS 26 and later blur a band at the top of the screen
  (see [ios-pwa-top-blur](https://github.com/rexdotsh/ios-pwa-top-blur)). The
  band goes away when the page starts below the status bar (style `default`,
  not `black-translucent`) and a fixed, full-width box with a background colour
  covers the top edge: `src/app.css` adds an invisible 12 px strip there, in
  standalone mode only. iOS reads the status bar style when the icon is added:
  re-add the icon after changing it. An icon with the old style starts the page
  behind the status bar: the navigation bar keeps clear of it with the top safe area.
