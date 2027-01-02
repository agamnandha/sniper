# Dustline

A 3D sniper game that runs in the browser. One page, no install.

## Play

Open `index.html` in a current desktop or mobile browser. The title screen asks whether you are on desktop or mobile.

To host it, turn on GitHub Pages for this repository (Settings, Pages, deploy from the `main` branch) and open the address GitHub gives you.

## What is in it

- A second campaign, Cold Front: five contracts in the mountains built around cameras, night vision, fuel dumps, a drive up a mountain road and an avalanche
- Fifteen contracts in the first campaign: quiet long-range jobs, hostage rescues, a convoy ambush, a bridge to blow, a running fight up a market street with mortars walking in behind you, a night raid across rooftops, a car chase across open desert and a getaway in the back of a truck with bikes, cars and helicopters behind you
- A training course, an endless Holdout mode, a daily contract with modifiers, and Run mode: five random contracts on one life with an upgrade to pick after each
- Three difficulties, first person throughout
- A loadout before each contract: bolt-action or semi-automatic long gun; carbine, shotgun or machine gun; silenced pistol; plus gear earned by rank
- A workshop: barrels, magazines, optics, a bipod and more, two to a gun, unlocked by the stars you earn on contracts. Its picture of the gun is drawn live, with the parts you have fitted, and the same parts show on the gun in your hands
- Raised starts are real hills: every face can be walked, with a worn way up, and no staircases
- Gadgets: a recon drone that tags guards, night vision, a thermal scope and tripwire charges
- Scenery and light built in code: mountains shaped by simulated erosion, a sea of summed waves, a scattering-style sky with low haze and light shafts, a raymarched cloud layer, paint that chips to bare steel and rust, plaster broken back to brick, grime, puddles that mirror a cube map captured from each map, and a film pass (motion blur, bloom, filmic highlights, grading). Graphics levels scale it down and Auto steps down by itself if the frame rate drops
- Movement: sprint, slide, climb walls and low roofs, leap an alley and catch the far edge
- A jeep and a motorbike you can drive, ram with and shoot from
- Buildings you can go into: a doorway, window openings to shoot from, and in tall ones an upper floor reached by stairs inside
- Destruction: rifle rounds go through wood, canvas and thin sheet metal; crates break up; fuel drums burn and explode and set each other off; a knocked-out vehicle blows if it is hit hard again
- Stealth: sight cones, hearing, alarm runners, takedowns, thrown stones. A guard who sees a body walks over and kneels by it before the alarm is raised, which is the moment to stop him
- Guards that work together: some flank, one throws a grenade when you sit tight, a wounded man is pulled into cover
- Guards that carry their weapons low and shoulder them to fight, flinch by where they are hit, limp, lean out past cover, and fall knees first
- Sound by surface: footsteps and bullet strikes differ on sand, stone, wood, metal, snow, sandbags and standing water, and rain drips in puddles
- Bullet drop and wind, with wind marks and a ranged scope
- Guard types: heavies, spotters and marksmen
- Weather: dust fronts and rain that change what guards can see and hear
- Yellow markers over every place you still have to go
- Objectives are small tasks, not a held key: flip through a folder and photograph the page the brief asks for, stop a moving blade on each strand to cut a hostage free, throw a charge's switches in the printed order, spring the latches on a case. The world keeps running behind them
- On hostage contracts you slide in down a rope from a hovering helicopter and are winched out from the flare
- The exit is a burning flare: a lit tip, sparks, a glow on the ground and red smoke that leans with the wind
- A kill camera on long headshots and a beat of slow motion on kills (one switch in the pause menu turns both off)
- Career points, ranks, medals and a service record
- A menu of pages over the live map, none of which scrolls: a grid of levels, separate pages for weapons, mods and gear, a picture of every one of them, and a loading screen around every map
- Touch controls with an adjustable layout, gamepad support, key rebinding and a colour-blind option
- Graphics on Auto lower themselves if the frame rate drops; a 20 second benchmark in Settings measures each level and picks one; a frame-rate readout is there too

## Controls (desktop defaults)

| Action | Key |
| --- | --- |
| Move | W A S D |
| Aim | Mouse |
| Fire | Left click |
| Scope | Right click (hold) or Q (toggle) |
| Zoom | Mouse wheel while scoped |
| Sprint / hold breath | Left Shift |
| Jump | Space |
| Climb a ledge | Space twice |
| Crouch / slide | C |
| Reload | R |
| Switch weapon | 1 2 3 |
| Interact, get in or out of a vehicle | F |
| Drive | W S, steer with A D |
| Takedown / drag body | E |
| Grenade | G |
| Medkit | H |
| Throw a stone | T |
| Map range | M |
| Night vision | X |
| Thermal scope | Z |
| Recon drone | 4 (Space and C change its height) |
| Tripwire charge | 5 |
| Inventory | Tab (hold) |

Every key can be changed under Settings and controls.

## Saving

Progress is kept in the browser's local storage, separately for each address the game is opened from. To move it to another browser or address, open Service record, copy the progress code, and load it in the other place.

## Working on it

`index.html` is built from the files in `src/`. Edit those, not `index.html`.

```
src/index.html      the page, with /*STYLE*/ and /*SCRIPT*/ placeholders
src/style.css       all styles
src/js/NN-*.js      the game, in sections, joined in name order
src/img/*.webp      the menu's pictures of every level, weapon and piece of gear
build.py            joins them into index.html
tools/              make_previews.py draws the pictures in src/img with the game's own engine
tests/              browser tests, see tests/README.md
```

```
python3 build.py            # write index.html
python3 build.py --check    # fail if index.html is out of date
python3 tests/run_all.py    # run the tests against the built page
```

The build only joins files. Nothing is bundled, transformed or minified, and the sections share one script scope, so the order of the files matters.

The pictures are kept in the repository, so a normal build needs nothing extra. After changing a map, run `python3 tests/make_test_page.py` and then `python3 tools/make_previews.py levels` to draw them again (`weapons` and `gear` redraw the models in `tools/preview_models.js`).

| Section | What lives there |
| --- | --- |
| `00-setup` to `04-extra-world-props` | renderer, textures, boxes and props, the scenery beyond the map |
| `04b-detail` | bevelled boxes, the dressing for crates, containers, sandbags, drums, wheels and vehicles, and buildings with rooms |
| `05-collision-nav`, `06-people` | collision, navigation graph, the human model |
| `07` to `10` | first-person weapon models, weather, guard types, vehicles (the convoy and the ones you drive) |
| `07b-visuals` | the look: haze, sky and clouds, mountains, water, the surface layers (chipped paint, plaster over brick, grime, puddles), the scene cube map, and the film pass |
| `07c-batch` | drawing: still meshes that share a material are drawn together, and leave the batch the moment they move, change or go |
| `11-audio`, `12-music` | sound effects (generated in code, plus the headshot recordings) and the music |
| `14-ai`, `15-squad-behaviour` | guard state machine, flanking, grenades, helping the wounded |
| `16b-gun-models` | the detailed gun models, used in the menu and in the player's hands, the parts fitted to them and the Workshop's live picture |
| `16-weapons`, `17-player` | weapon table, loadout and workshop, firing, penetration and destruction, gadgets, movement and mantling |
| `17b-tasks` | the objective tasks (documents, bindings, charges, the case) and the rope insertion and extraction |
| `18-hud` | objectives, minimap, markers |
| `19-missions` | every contract's map and rules |
| `20` to `23` | career, medals and run mode, main loop, menu, settings and touch controls |

## Built with

- [Three.js](https://threejs.org/) r128 (MIT licence), loaded from cdnjs
- Saira Stencil One and Barlow Condensed from Google Fonts (SIL Open Font Licence)
- Gun sounds, music and textures are generated in code. The four headshot sounds are short recordings embedded in `src/js/11-audio.js`. No image files are used.
