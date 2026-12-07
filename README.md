# Dustline

A 3D sniper game that runs in the browser. One file, no install, no build step.

## Play

Open `index.html` in a current desktop or mobile browser. The title screen asks whether you are on desktop or mobile.

To host it, turn on GitHub Pages for this repository (Settings, Pages, deploy from the `main` branch) and open the address GitHub gives you.

## What is in it

- Thirteen story contracts, from a walled compound at midday to a running fight up a market street with mortars walking in behind you
- A training course, an endless Holdout mode and a daily contract with modifiers
- Three difficulties, first and third person views
- Sprinting, sliding, and climbing over walls and onto low roofs
- Stealth: sight cones, hearing, bodies being found, alarm runners, takedowns, thrown stones
- Bullet drop and wind, with wind marks and a ranged scope
- A kill camera on long headshots and a beat of slow motion on kills (one switch in the pause menu turns both off)
- Guard types: heavies, spotters, marksmen and guard dogs that bark but do not bite
- Weather: dust fronts and rain that change what guards can see and hear
- Career points, ranks, unlockable gear, medals and a service record
- Touch controls with an adjustable layout, gamepad support, key rebinding and a colour-blind option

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
| Interact | F |
| Takedown / drag body | E |
| Grenade | G |
| Medkit | H |
| Throw a stone | T |
| First / third person | V |
| Map range | M |
| Inventory | Tab (hold) |

Every key can be changed under Settings and controls.

## Saving

Progress is kept in the browser's local storage, separately for each address the game is opened from. To move it to another browser or address, open Service record, copy the progress code, and load it in the other place.

## Built with

- [Three.js](https://threejs.org/) r128 (MIT licence), loaded from cdnjs
- Saira Stencil One and Barlow Condensed from Google Fonts (SIL Open Font Licence)
- All sound, music and textures are generated in code. No recorded audio or image files are used.
