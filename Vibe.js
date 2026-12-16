setcps(118/60/4)

$: stack(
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

$: note("<[c2 g2 c3 b2] [a1 e2 a2 g2] [d2 a2 d3 c3] [g1 d2 f2 b2]>")
  .s("gm_acoustic_bass")
  .gain(0.9)
  .color("#ff00ff")
  ._pianoroll({ active: "#00ffff", labels: 1, autorange: 1 })

$: note("<[c4,e4,g4,b4] [a3,c4,e4,g4] [d4,f4,a4,c5] [g3,b3,d4,f4]>")
  .s("steinway")
  .struct("x ~ x x ~ x x ~")
  .room(0.35)
  .gain(0.75)
  .color("#00ff88 #00e5ff #ffbe0b #ff5e5b")
  ._pianoroll({ active: "#ffffff", labels: 1, autorange: 1 })

$: note("<[e5 g5 c6 b5] [a5 g5 e5 c5] [f5 a5 d6 c6] [b5 d6 g6 f6]>")
  .s("gm_celesta")
  .room(0.5)
  .delay(0.25)
  .gain(0.85)
  .color("#38bdf8")
  ._pianoroll({ active: "#fef08a", labels: 1, autorange: 1 })

$: note("<[~ c5 ~ e5] [~ a4 ~ c5] [~ d5 ~ f5] [~ g4 ~ b4]>")
  .s("handbells")
  .gain(0.7)
  .room(0.6)
  .color("#fb7185")
  ._pianoroll({ active: "#67e8f9", labels: 1, autorange: 1 })
