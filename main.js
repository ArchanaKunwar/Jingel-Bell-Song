setcps(118 / 60 / 4)

const groove = stack(
  s("akailinn_bd ~ akailinn_bd ~")
    .color("#ff2a6d")
    ._pianoroll({ active: "#ffffff", fill: 1 }),
  s("~ akailinn_sd ~ akailinn_sd")
    .color("#05d9e8")
    ._pianoroll({ active: "#ffffff", fill: 1 }),
  s("sleighbells*8")
    .gain(0.65)
    .color("#ffe600")
    ._pianoroll({ active: "#ffffff" })
)

const bass = note("<[c2 g2 c3 b2] [a1 e2 a2 g2] [d2 a2 d3 c3] [g1 d2 f2 b2]>")
  .s("gm_acoustic_bass")
  .gain(0.9)
  .color("#ff00ff")
  ._pianoroll({ active: "#00ffff", labels: 1, autorange: 1 })

const chords = note("<[c4,e4,g4,b4] [a3,c4,e4,g4] [d4,f4,a4,c5] [g3,b3,d4,f4]>")
  .s("steinway")
  .struct("x ~ x x ~ x x ~")
  .room(0.35)
  .gain(0.75)
  .color("#00ff88 #00e5ff #ffbe0b #ff5e5b")
  ._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 })

const celesta = note("<[e5 g5 c6 b5] [a5 g5 e5 c5] [f5 a5 d6 c6] [b5 d6 g6 f6]>")
  .s("gm_celesta")
  .room(0.5)
  .delay(0.25)
  .gain(0.85)
  .color("#38bdf8")
  ._pianoroll({ active: "#fef08a", labels: 1, autorange: 1 })

const handbells = note("<[~ c5 ~ e5] [~ a4 ~ c5] [~ d5 ~ f5] [~ g4 ~ b4]>")
  .s("handbells")
  .gain(0.7)
  .room(0.6)
  .color("#fb7185")
  ._pianoroll({ active: "#67e8f9", labels: 1, autorange: 1 })

arrange(
  [13, stack(
    note(`
      g3@1 e4@1 d4@1 c4@1 g3@3 f3@0.5 f#3@0.5
      g3@1 e4@1 d4@1 c4@1 a3@4
      a3@1 f4@1 e4@1 d4@1 b3@4
      g4@1 g4@1 f4@1 d4@1 e4@4
      g3@1 e4@1 d4@1 c4@1 g3@3 f3@0.5 f#3@0.5
      g3@1 e4@1 d4@1 c4@1 a3@4
      a3@1 f4@1 e4@1 d4@1
    `).slow(13).sound("piano").color("#ffea00")._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 }),
    groove,
    bass.gain(0.75),
    handbells.gain(0.55)
  )],

  [13, stack(
    note(`
      e4@1 e4@1 e4@2 e4@1 e4@1 e4@2
      e4@1 g4@1 c4@1.5 d4@0.5 e4@4
      f4@1 f4@1 f4@1 f4@0.5 f4@0.5 f4@1
      e4@1 e4@1 e4@0.5 e4@0.5 e4@1
      d4@1 d4@1 e4@1 d4@2 g4@2
      e4@1 e4@1 e4@2 e4@1 e4@1 e4@2
      e4@1 g4@1 c4@1.5 d4@0.5 e4@4
      f4@1 f4@1 f4@1 f4@0.5 f4@0.5 f4@1
      e4@1 e4@1 e4@0.5 e4@0.5 g4@1 g4@1 f4@1 d4@1
    `).slow(13).sound("piano").color("#ffea00")._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 }),
    groove,
    bass,
    chords
  )],

  [13, stack(
    note(`
      c4@1 c4@1 c4@1 c4@0.5 c4@0.5 c4@1
      e4@1 e4@1 e4@0.5 e4@0.5 e4@1
      d4@1 d4@1 e4@1 d4@2 g4@2
      e4@1 e4@1 e4@2 e4@1 e4@1 e4@2
      e4@1 g4@1 c4@1.5 d4@0.5 e4@4
      f4@1 f4@1 f4@1 f4@0.5 f4@0.5 f4@1
      e4@1 e4@1 e4@0.5 e4@0.5 g4@1 g4@1 a4@1 b4@1
    `).slow(13).sound("piano").color("#ffea00")._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 }),
    groove,
    bass,
    chords,
    celesta
  )],

  [13, stack(
    note(`
      g3@1 e4@1 d4@1 c4@1 g3@3 f3@0.5 f#3@0.5
      g3@1 e4@1 d4@1 c4@1 a3@4
      a3@1 f4@1 e4@1 d4@1
      g4@1 g4@1 g4@1 g4@0.5 g4@0.5 a4@1 g4@1 f4@1 d4@1 c4@2 g4@2
      e4@1 e4@1 e4@2 e4@1 e4@1 e4@2
      e4@1 g4@1 c4@1.5 d4@0.5 e4@4
      f4@1 f4@1 f4@1 f4@0.5 f4@0.5 f4@1
      e4@1 e4@1 e4@0.5 e4@0.5 g4@1 g4@1 f4@1 d4@1
    `).slow(13).sound("piano").color("#ffea00")._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 }),
    groove,
    bass,
    chords,
    celesta,
    handbells
  )],

  [13, stack(
    note(`
      f4@1 f4@1 f4@1 f4@0.5 f4@0.5 f4@1
      e4@1 e4@1 e4@0.5 e4@0.5 g4@1 g4@1 a4@1 b4@1
      g3@1 e4@1 d4@1 c4@1 g3@3 f3@0.5 f#3@0.5
      g3@1 e4@1 d4@1 c4@1 a3@4
      a3@1 f4@1 e4@1 d4@1
      g4@1 g4@1 g4@1 g4@0.5 g4@0.5 a4@1 g4@1 f4@1 d4@1 c4@2 g4@2
      e4@1 e4@1 e4@2 e4@1 e4@1 e4@2
      e4@1 g4@1 c4@1.5 d4@0.5
    `).slow(13).sound("piano").color("#ffea00")._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 }),
    groove,
    bass,
    chords.room(0.55),
    celesta.room(0.65),
    handbells.room(0.75)
  )]
)
