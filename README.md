# Jingle Bells — Strudel Remix

A Christmas track built in Strudel (https://strudel.cc), combining a piano-only Jingle Bells arrangement with a layered "Christmas vibe" loop (sleighbells, bass, steinway chords, celesta, handbells).

---

## How to run

1. Open strudel.cc
2. Paste the contents of main.js into the editor
3. Hit Ctrl+Enter to play

---

## Structure

The final track is arranged in 5 sections of 13 bars each, layering elements in gradually:

Section 1 (bars 1–13): Piano + groove + bass + handbells.  
Section 2 (bars 14–26): + steinway chords.  
Section 3 (bars 27–39): + celesta melody.  
Section 4 (bars 40–52): Full stack.  
Section 5 (bars 53–65): Full stack with extra reverb/room.  


---


## Layers

Piano — the Jingle Bells melody, .slow(13) per section.   
Groove — kick (akailinn_bd), snare (akailinn_sd), sleighbells*8.   
Bass — gm_acoustic_bass, 4-bar chord loop (Cmaj7 → Am7 → Dm7 → G7).  
Chords — steinway with syncopated .struct("x ~ x x ~ x x ~").  
Celesta — gm_celesta high-register melody with delay + room.  
Handbells — sparse handbells hits with heavy reverb. 

---


## Notes

All patterns use _pianoroll with color coding for visual feedback in the editor.    
The 4-bar harmonic loop cycles under the 13-bar piano sections, so the chord progression repeats while the melody stretches across each section
Gain staging was tuned so the piano stays upfront (bass at 0.75, handbells at 0.55 in section 1)

---

## License

This project is licensed under the [MIT License](LICENSE) — see the LICENSE.md file for details. 

