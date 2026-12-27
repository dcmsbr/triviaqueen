// Science. One fact per line group; the format is explained in README.md.
ADD({ track: 'sci', name: 'Science', blocks: [
  { id: 'sci1', name: 'Units, planets, symbols and people', facts: [
    { id: 'sci1-newton', a: 'Newton', alts: ['newtons'], kind: 'a unit of measurement', q: [
      'This is the SI unit of force.',
      'One of these is the force needed to accelerate one kilogram by one meter per second squared.',
      'Your weight can be measured in this unit, named for the author of Principia.'],
      why: 'Isaac Newton’s second law says force equals mass times acceleration, so the unit of force carries his name.' },
    { id: 'sci1-jupiter', a: 'Jupiter', alts: [], kind: 'a planet', q: [
      'The Great Red Spot is a storm on this planet.',
      'This is the largest planet in the solar system.',
      'Io, Europa, Ganymede and Callisto all orbit this planet.'],
      why: 'It is the biggest planet, named for the king of the Roman gods. Its red spot is a storm wider than Earth.' },
    { id: 'sci1-gold', a: 'Gold', alts: [], no: ['silver'], kind: 'an element', q: [
      'This element has the symbol Au.',
      'The symbol for this metal comes from the Latin word aurum.',
      'This metal, atomic number 79, is measured in karats.'],
      why: 'Au is short for aurum, the Latin name. Aluminum, which looks similar on paper, is Al.' },
    { id: 'sci1-curie', a: 'Marie Curie', alts: ['curie', 'madame curie', 'sklodowska curie', 'marie sklodowska curie'], no: ['pierre curie', 'irene curie'], kind: 'a scientist', q: [
      'This scientist won Nobel Prizes in both physics and chemistry.',
      'She discovered polonium and radium with her husband, Pierre.',
      'Born in Warsaw, she coined the word “radioactivity.”'],
      why: 'She named polonium after Poland, her homeland. She was the first person to win two Nobel Prizes.' },
    { id: 'sci1-mendel', a: 'Gregor Mendel', alts: ['mendel'], no: ['mendeleev', 'dmitri mendeleev'], kind: 'a scientist', q: [
      'This friar worked out basic laws of heredity by breeding pea plants.',
      'This 19th-century scientist, who worked in Brno, is called the father of genetics.',
      'This man named traits “dominant” and “recessive” after experiments in a monastery garden.'],
      why: 'He counted traits in thousands of pea plants. Don’t mix him up with Mendeleev, who made the periodic table.' },
    { id: 'sci1-pascal', a: 'Pascal', alts: ['pascals'], kind: 'a unit of measurement', pair: 'sci1-newton', q: [
      'This is the SI unit of pressure.',
      'One newton spread over one square meter equals one of these.',
      'This pressure unit is named for a French thinker who also has a famous “wager.”'],
      why: 'Pressure is force spread over an area, so one pascal is one newton per square meter.' },
    { id: 'sci1-mars', a: 'Mars', alts: [], kind: 'a planet', pair: 'sci1-jupiter', q: [
      'Olympus Mons, the tallest known volcano in the solar system, is on this planet.',
      'Phobos and Deimos are the two moons of this planet.',
      'Iron oxide gives this planet its red color.'],
      why: 'The whole planet looks red because of rusty dust. Jupiter only has a red spot.' },
    { id: 'sci1-silver', a: 'Silver', alts: [], kind: 'an element', pair: 'sci1-gold', q: [
      'This element has the symbol Ag.',
      'Argentina gets its name from the Latin word for this metal.',
      'This metal conducts electricity better than any other metal.'],
      why: 'Ag is short for argentum. Early explorers hoped to find silver in the land they called Argentina.' },
    { id: 'sci1-linnaeus', a: 'Carl Linnaeus', alts: ['linnaeus', 'carolus linnaeus', 'linne', 'von linne', 'carl von linne'], kind: 'a scientist', pair: 'sci1-mendel', q: [
      'This Swedish botanist set the standard for two-part Latin species names.',
      'We owe the format of names like Homo sapiens to this 18th-century scientist.',
      'Systema Naturae is the major work of this “father of taxonomy.”'],
      why: 'He named and sorted living things. Mendel, a century later, explained how traits are inherited.' },
    { id: 'sci1-joule', a: 'Joule', alts: ['joules'], kind: 'a unit of measurement', pair: 'sci1-newton', q: [
      'This is the SI unit of energy.',
      'A food calorie equals about 4,184 of these.',
      'One watt means using one of these every second.'],
      why: 'Pushing with one newton for one meter uses one joule. It is named for the English physicist James Joule.' },
    { id: 'sci1-venus', a: 'Venus', alts: [], kind: 'a planet', pair: 'sci1-mars', q: [
      'This is the hottest planet in the solar system.',
      'This planet takes longer to spin once than to go around the Sun.',
      'This planet, second from the Sun, is often called the morning star or the evening star.'],
      why: 'Its thick carbon dioxide atmosphere traps heat, so it is hotter than Mercury even though it is farther from the Sun.' },
    { id: 'sci1-lead', a: 'Lead', alts: [], kind: 'an element', pair: 'sci1-silver', q: [
      'This element has the symbol Pb.',
      'The word “plumber” comes from the Latin name of this metal.',
      'This heavy metal was once added to gasoline and house paint.'],
      why: 'Pb is short for plumbum. Roman water pipes were made of lead, which gives us “plumbing.”' } ] },
  { id: 'sci2', name: 'Cells, bones, animals, Earth and space', facts: [
    { id: 'sci2-mito', a: 'Mitochondria', alts: ['mitochondrion'], kind: 'a part of the cell', q: [
      'These structures release most of a cell’s usable energy.',
      'These parts of the cell have their own DNA, usually inherited only from the mother.',
      'These are often called the “powerhouses of the cell.”'],
      why: 'They turn food molecules into ATP, the cell’s fuel.' },
    { id: 'sci2-clavicle', a: 'Clavicle', alts: ['clavicles'], kind: 'a bone', q: [
      'This is the medical name for the collarbone.',
      'This bone gets its name from the Latin for “little key.”',
      'This slender bone joins the breastbone to the shoulder blade.'],
      why: 'It comes from the Latin clavicula, “little key.” It runs sideways across the top of your chest.' },
    { id: 'sci2-mohs', a: 'Mohs scale', alts: ['mohs', 'mohs hardness scale'], no: ['moho', 'moho scale'], kind: 'a scale', q: [
      'This scale of mineral hardness runs from talc to diamond.',
      'Diamond is a 10 on this scale, and talc is a 1.',
      'A German mineralogist created this scale in the early 1800s by testing which minerals scratch others.'],
      why: 'Friedrich Mohs ranked minerals by what scratches what. The S is part of his name.' },
    { id: 'sci2-monotreme', a: 'Monotremes', alts: ['monotreme', 'monotremata'], kind: 'a group of animals', q: [
      'The platypus and echidnas belong to this group of egg-laying mammals.',
      'This is the only group of living mammals that lays eggs.',
      'This animal group’s name is Greek for “single hole.”'],
      why: 'They are named for having one opening for both waste and eggs. Only the platypus and echidnas are left.' },
    { id: 'sci2-horizon', a: 'Event horizon', alts: ['the event horizon'], kind: 'a boundary', q: [
      'This is the boundary around a black hole past which light can’t escape.',
      'In 2019, a telescope named for this boundary released the first image of a black hole’s shadow.',
      'This two-word term marks the point of no return at a black hole.'],
      why: 'Nothing that happens past it can be seen from outside, just as you can’t see past the horizon.' },
    { id: 'sci2-golgi', a: 'Golgi apparatus', alts: ['golgi', 'golgi body', 'golgi complex'], kind: 'a part of the cell', pair: 'sci2-mito', q: [
      'This part of the cell sorts and packages proteins for shipping.',
      'This stack of flattened sacs in the cell is named for an Italian Nobel Prize winner.',
      'This is sometimes compared to the cell’s post office.'],
      why: 'Camillo Golgi described it in 1898. It packages things, while mitochondria power things.' },
    { id: 'sci2-sternum', a: 'Sternum', alts: [], kind: 'a bone', pair: 'sci2-clavicle', q: [
      'This is the medical name for the breastbone.',
      'Most of your ribs connect, through cartilage, to this flat bone.',
      'During CPR, you press down on this bone.'],
      why: 'It runs down the middle of your chest. The clavicles attach at its top.' },
    { id: 'sci2-moho', a: 'Moho', alts: ['mohorovicic', 'mohorovicic discontinuity', 'moho discontinuity'], no: ['mohs', 'mohs scale'], kind: 'a boundary', pair: 'sci2-mohs', q: [
      'This is the boundary between Earth’s crust and its mantle.',
      'This boundary, usually known by a short nickname, honors a Croatian scientist who found it by studying earthquake waves.',
      'Earthquake waves speed up when they cross this boundary, a few miles under the ocean floor.'],
      why: 'It is short for the Mohorovičić discontinuity. The Moho is a place underground, and Mohs is a hardness scale.' },
    { id: 'sci2-marsupial', a: 'Marsupials', alts: ['marsupial', 'marsupialia'], kind: 'a group of animals', pair: 'sci2-monotreme', q: [
      'Kangaroos, koalas and opossums belong to this group of mammals.',
      'The name of this mammal group comes from the Latin for “pouch.”',
      'Newborns in this mammal group finish developing outside the womb, often in a pouch.'],
      why: 'Marsupium means pouch. Marsupials give birth to tiny live young, and monotremes lay eggs.' },
    { id: 'sci2-singularity', a: 'Singularity', alts: ['a singularity', 'gravitational singularity'], kind: 'a point in space', pair: 'sci2-horizon', q: [
      'In theory, this is the point of infinite density at the center of a black hole.',
      'This word names both the center of a black hole and a predicted runaway moment in artificial intelligence.',
      'General relativity breaks down at this point inside a black hole.'],
      why: 'The singularity is the center, and the event horizon is the edge.' },
    { id: 'sci2-whale', a: 'Blue whale', alts: ['blue whales'], kind: 'an animal', q: [
      'This is the largest animal alive today.',
      'This animal, which can pass 90 feet in length, feeds almost entirely on krill.',
      'This ocean mammal is heavier than any known dinosaur was.'],
      why: 'The African elephant is only the largest land animal. When a clue says “animal,” check the ocean too.' },
    { id: 'sci2-scapula', a: 'Scapula', alts: ['scapulae'], kind: 'a bone', pair: 'sci2-clavicle', q: [
      'This is the medical name for the shoulder blade.',
      'This flat, triangular bone sits on the upper back.',
      'The rotator cuff muscles attach to this flat bone.'],
      why: 'The scapula is on your back and the clavicle is on your front. They meet at the shoulder.' } ] }
] });
