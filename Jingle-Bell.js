setcps(120 / 60 / 4) 

arrange(
  // SECTION 1: bars 1–13 
  [13, stack(
    note(`
      g3@1 e4@1 d4@1 c4@1 g3@3 f3@0.5 f#3@0.5
      g3@1 e4@1 d4@1 c4@1 a3@4
      a3@1 f4@1 e4@1 d4@1 b3@4
      g4@1 g4@1 f4@1 d4@1 e4@4
      g3@1 e4@1 d4@1 c4@1 g3@3 f3@0.5 f#3@0.5
      g3@1 e4@1 d4@1 c4@1 a3@4
      a3@1 f4@1 e4@1 d4@1
    `).slow(13).sound("piano")
  )],

  // SECTION 2: bars 14–26 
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
    `).slow(13).sound("piano")
  )],

  // SECTION 3: bars 27–39 
  [13, stack(
    note(`
      c4@1 c4@1 c4@1 c4@0.5 c4@0.5 c4@1
      e4@1 e4@1 e4@0.5 e4@0.5 e4@1
      d4@1 d4@1 e4@1 d4@2 g4@2
      e4@1 e4@1 e4@2 e4@1 e4@1 e4@2
      e4@1 g4@1 c4@1.5 d4@0.5 e4@4
      f4@1 f4@1 f4@1 f4@0.5 f4@0.5 f4@1
      e4@1 e4@1 e4@0.5 e4@0.5 g4@1 g4@1 a4@1 b4@1
    `).slow(13).sound("piano")
  )],

  // SECTION 4: bars 40–52 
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
    `).slow(13).sound("piano")
  )],

  // SECTION 5: bars 53–65 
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
    `).slow(13).sound("piano")
  )]
)
