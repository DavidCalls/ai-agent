# Original audio recovery and animation timings

This note documents static observations from the selected local game cache (package directory 515). Source modules were read as text, never executed. Full dynamic parity across every game mode remains unverified.

## Audio identity

`sheep-offline/assets/audio-manifest.json` records original cached paths, original asset URLs, SHA256 and byte lengths for 13 recovered MP3s. Cocos resource config `paths` + `uuids` maps compressed UUID to its audio key; `cacheList.json` maps that UUID's native URL to its local cache file. All copied MP3 bytes match the manifest. No oscillator or substitute file is used.

Recovered music: `main_music`, `game_begin`, `game_cycle`.
Recovered SFX: `clickBlock`, `crush`, `levelInit`, `combo`, `almost_fail`, `meet_bottom`, `danger_all_eliminate`, `reveal_four`, `block_bricks`, `transitFont`.

`blockRandom`, `moveOut`, and other uncached sounds remain missing. The audio API reports an unavailable-asset status for these names rather than silently substituting a different sound.

## Playback evidence

`modules/audio-manager.js`, `playGameBgMusic()` calls `playIntroLoopBgm(game_begin, game_cycle, {crossFadeSeconds:.08})` in the default non-AB-test branch. Alternate activity/AB-test branches select BGM1/BGM2; those files were not in this cache. `getSceneBgmPath()` uses `audio/music/main_music` in the main scene (and `_Global` on a separate platform branch).

`audio.js` uses recovered local MP3s through actual HTMLAudioElements, queues desired music until the first pointer/key gesture, and exposes playback/error status. It recreates the intro-to-loop transition with an 80ms volume crossfade; browser scheduling and HTMLMediaElement decoding are different from Cocos audioEngine, so sample-perfect looping is not established. Playback volume is normalized for the independent browser implementation, not verified against the original game's current account settings.

`tests/audio-browser.cjs` launches local Chrome without Playwright's `--mute-audio`; verifies media time advancement, original click effect start, real WebAudio decoding of original `crush.mp3` with nonzero PCM peak, mute/resume and intro-to-loop transition. It does not establish the user's physical speakers, system volume, or device routing are audible.

## Exact static timing observations

- `modules/blockPrefab.js`, `touchStart()`: play `audio/sound/clickBlock.mp3` (unless level-theme override), tween scale to `1.4 * newScale` over 0.10 seconds.
- `modules/blockPrefab.js`, `touchEnd()`: transfer through the bound touch callback only if the tile is light and not already chosen; touch-cancel returns scale over 0.10 seconds.
- `modules/crushArea.js`, constructor: `blockMaxWidth=120`, `newScale=.8`, `moveSpeed=2000`, `failNumber=7`.
- `modules/crushArea.js`, `getMoveTime(e,t)`: `Math.sqrt(util.pointLength(e,t)) / moveSpeed`. `modules/util.js` establishes `pointLength` is squared Euclidean distance, so this is distance / 2000 seconds in original scene units.
- `modules/crushArea.js`, `updateNewPosition()`: target slot x is index * 120 * .8 + 120 * .8 / 2 + 14, y=8, scale=.8. On landing: 0.08 seconds to .92 of slot scale, 0.10 seconds to 1.08, 0.05 seconds back to slot scale. Then it schedules matching/full-slot checks. The bounce itself is asynchronous to matching.
- `modules/crushArea.js`, `isCrushBlock()`: only three equal types with isReady=true eliminate; shrink all three to scale 0 over 0.10 seconds, then destroy nodes. Remove the three entries from logical tray immediately, clear undo history and schedule reposition. Combo shake is duration .15, amplitude 15, shakeTimes 10, regressing mode, vertical direction.
- `modules/moveOutArea.js`, `addThreeOutBlock()`: preserve world position through parent transfer, attach original block-tail effect for .2 seconds, then update target positions.
- `modules/moveOutArea.js`, `updateBlockPosStatus()`: tween to reserved-area position and scale over .15 seconds.
- `modules/chessboard.js`, `playInitBlockAnimate()`: levelInit sound is delayed .30 seconds. Per-tile stagger is .02 * (column - minimum column) + .02 * (maximum row - row). Each tile descends one viewport height over .80 seconds, then moves y -5 over .10, y +8 over .10, y -3 over .10. Recheck visible-mask/initial visuals after landing.

A faithful renderer must transform original scene-unit distances using its canvas/viewport scaling. These observations do not prove that HTML layout, original spine/particle animations, and every state transition are fully equivalent.
