# Tests

Browser tests that drive the built `index.html` in headless Chrome.

## Setup

```
pip install playwright && playwright install chromium
npm install three@0.128.0        # a local copy of three.js so the tests run offline
```

Set `CHROME=/path/to/chrome` to use an installed browser instead of Playwright's.

## Run

```
python3 build.py                 # tests run against the built page
python3 tests/run_all.py         # or one file: python3 tests/test_smoke.py
```

| File | What it checks |
| --- | --- |
| `test_smoke.py` | Every contract starts on every difficulty with no errors and nobody spawned inside a wall |
| `test_regression.py` | Guard behaviour on the nine original contracts still in the game against a recorded baseline |
| `test_mouse_lock.py` | With a stand-in that follows Chrome's rule (no new lock for 1.25 s after Esc), play never continues with a loose cursor; a browser that never locks still plays |
| `test_movement.py` | Mantling limits and roof-to-roof leaps |
| `test_contracts.py` | Gauntlet, Roofline, Border Run and Cut Off from start to finish, including driving |
| `test_campaign.py` | Each contract of the second campaign through to a win |
| `test_visuals.py` | The film pass, clouds, mountains, water, the surface layers, the scene cube map and the rebuilt guards are wired up at each graphics level and no shader fails |
| `test_systems.py` | Destruction and penetration, gadgets, the weapon workshop and run mode |
| `test_weapons.py` | Every weapon in the loadout loads and kills |
| `test_world.py` | The benchmark, sound by surface, guard animation, dressed props, and walking into buildings and up their stairs |
| `test_terrain.py` | Each raised start is a hill walked up and down on foot with no staircase, guards can path to the top, and a watch tower cannot be walked through |
| `test_hands_bodies.py` | The detailed guns in the player's hands and the parts fitted to them, guards finding a body, seated vehicle crews, the rebuilt trucks and jeeps, Blackout's way in and the explosion sound |
| `test_explosions_hud.py` | Explosion effects and camera shake, Border Run's pursuers and road marks, Blackout's pistol, automatic reloading, what shows through the scope, the retired duels, Overwatch's pace, the Workshop's live picture, the health bar, the alarm box marker and the loading tips |
| `test_objectives.py` | The objective tasks (documents, bindings, charges, the case), the rope insertion and extraction on hostage contracts, the flare, per-contract puddles and the Holdout wave gaps |
| `test_batch.py` | Still meshes are drawn in batches: far fewer draws for the same frame, a batched wall still blocks sight, and anything smashed, moved, repainted or hidden leaves its batch |
| `test_menu.py` | The menu's home page and its tabbed pages on a desktop and a phone: every contract reachable in two taps, no page scrolling, weapons and mods apart, the picture on every level, weapon and piece of gear, the field of view limit, and the loading screen going up before a map is built and down as play starts |

`make_test_page.py` writes `tests/_page/index.html`: the game plus a hook, `window.__d`, that exposes its internals to the tests.
The tests step the simulation directly, so they do not depend on frame rate. They do not judge how the game looks, sounds or feels.
