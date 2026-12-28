// World geography. One fact per line group; the format is explained in README.md.
ADD({ track: 'geo', name: 'World geography', blocks: [
  { id: 'geo1', name: 'Capitals of Asia and the Pacific', facts: [
    { id: 'geo1-ulaanbaatar', a: 'Ulaanbaatar', alts: ['ulan bator', 'ulaan baatar', 'ulan baatar'], kind: 'a capital in Asia', q: [
      'This is the capital of Mongolia.',
      'This capital’s name means “Red Hero.”',
      'Measured by average yearly temperature, this is the coldest national capital in the world.'],
      why: 'Ulaan means “red” and baatar means “hero.” The city got the name in 1924, when the Mongolian People’s Republic was founded.' },
    { id: 'geo1-hanoi', a: 'Hanoi', alts: ['ha noi'], no: ['ho chi minh city', 'saigon'], kind: 'a capital in Asia', q: [
      'This is the capital of Vietnam.',
      'Ho Chi Minh’s embalmed body lies in a mausoleum in this city.',
      'American prisoners of war nicknamed a prison in this city “the Hilton.”'],
      why: 'It was the capital of North Vietnam, then of the whole country from 1976. Ho Chi Minh City, once called Saigon, has more people but isn’t the capital.' },
    { id: 'geo1-canberra', a: 'Canberra', alts: [], no: ['sydney', 'melbourne'], kind: 'a capital in Oceania', q: [
      'This is the capital of Australia.',
      'This city was built as a compromise between two rivals, Sydney and Melbourne.',
      'Two American architects, Walter Burley Griffin and Marion Mahony Griffin, designed this planned capital.'],
      why: 'Sydney is bigger and more famous, so it is the usual wrong answer. Sydney and Melbourne both wanted to be the capital, so neither one got it.' },
    { id: 'geo1-kathmandu', a: 'Kathmandu', alts: ['katmandu'], kind: 'a capital in Asia', q: [
      'This is the capital of Nepal.',
      'The overland “hippie trail” of the 1960s and 70s usually ended in this Himalayan city.',
      'Boudhanath, one of the largest Buddhist stupas in the world, is in this capital.'],
      why: 'Travelers stopped here because Tibet was closed to them. One of its streets is still nicknamed Freak Street.' },
    { id: 'geo1-baghdad', a: 'Baghdad', alts: ['bagdad'], kind: 'a capital in Asia', q: [
      'This is the capital of Iraq.',
      'The House of Wisdom was a famous center of learning in this city.',
      'The caliph al-Mansur founded this city on the Tigris River in 762 and laid it out as a circle.'],
      why: 'It was the capital of the Abbasid Caliphate and one of the biggest cities in the world, until the Mongols destroyed much of it in 1258.' },
    { id: 'geo1-bishkek', a: 'Bishkek', alts: ['pishpek'], kind: 'a capital in Asia', pair: 'geo1-ulaanbaatar', q: [
      'This is the capital of Kyrgyzstan.',
      'This Central Asian capital was called Frunze from 1926 to 1991.',
      'This capital shares its name with a paddle used to stir fermented mare’s milk.'],
      why: 'Frunze was a Bolshevik commander who was born there. Bishkek is in Kyrgyzstan, a former Soviet republic. Ulaanbaatar is in Mongolia, which never was one.' },
    { id: 'geo1-phnompenh', a: 'Phnom Penh', alts: ['pnom penh', 'phnom pen'], kind: 'a capital in Asia', pair: 'geo1-hanoi', q: [
      'This is the capital of Cambodia.',
      'The Khmer Rouge forced everyone out of this city in April 1975.',
      'This capital stands where the Tonle Sap and Mekong rivers meet.'],
      why: 'The name means “Penh’s hill,” after the woman who is said to have founded it. Phnom Penh is Cambodia’s capital, and Hanoi is Vietnam’s.' },
    { id: 'geo1-wellington', a: 'Wellington', alts: [], no: ['auckland'], kind: 'a capital in Oceania', pair: 'geo1-canberra', q: [
      'This is the capital of New Zealand.',
      'This is the southernmost capital of any independent country.',
      'This capital is named for the duke who beat Napoleon at Waterloo.'],
      why: 'Auckland is bigger, but this has been the capital since 1865. Wellington is New Zealand’s, and Canberra is Australia’s.' },
    { id: 'geo1-thimphu', a: 'Thimphu', alts: ['thimbu', 'thimpu'], kind: 'a capital in Asia', pair: 'geo1-kathmandu', q: [
      'This is the capital of Bhutan.',
      'This Himalayan capital has no traffic lights. Police officers direct the cars by hand.',
      'Travelers flying to this Himalayan capital land at Paro, because it has no airport of its own.'],
      why: 'A set of traffic lights was put in once, then taken out again. Thimphu is in Bhutan and Kathmandu is in Nepal, both in the Himalayas.' },
    { id: 'geo1-tehran', a: 'Tehran', alts: ['teheran'], kind: 'a capital in Asia', pair: 'geo1-baghdad', q: [
      'This is the capital of Iran.',
      'Students stormed the US embassy in this city in 1979, starting a 444-day hostage crisis.',
      'Roosevelt, Churchill and Stalin all met for the first time in this capital, in 1943.'],
      why: 'Hook: Tehran and Iran both end in “ran.” That leaves Baghdad for Iraq, next door.' },
    { id: 'geo1-astana', a: 'Astana', alts: [], no: ['almaty', 'nur sultan'], kind: 'a capital in Asia', pair: 'geo1-bishkek', q: [
      'This is the capital of Kazakhstan.',
      'From 2019 to 2022, this capital was called Nur-Sultan, after a former president.',
      'This city’s name is simply the Kazakh word for “capital.”'],
      why: 'It replaced Almaty as the capital in 1997. Astana is Kazakhstan’s capital, and Bishkek is Kyrgyzstan’s.' },
    { id: 'geo1-islamabad', a: 'Islamabad', alts: [], no: ['karachi', 'lahore'], kind: 'a capital in Asia', q: [
      'This is the capital of Pakistan.',
      'This planned city was built in the 1960s to replace Karachi as the capital.',
      'The Faisal Mosque, shaped like a desert tent, is in this capital.'],
      why: 'The name means “City of Islam.” Karachi, on the coast, is still the country’s biggest city.' } ] },
  { id: 'geo2', name: 'Capitals of Africa and the Americas', facts: [
    { id: 'geo2-ouagadougou', a: 'Ouagadougou', alts: ['wagadugu', 'wagadougou', 'ouaga'], kind: 'a capital in Africa', q: [
      'This is the capital of Burkina Faso.',
      'FESPACO, Africa’s largest film festival, is held in this city every two years.',
      'Until 1984, this city was the capital of a country called Upper Volta.'],
      why: 'Say it “wah-guh-DOO-goo.” The country changed its name, but the capital stayed the same.' },
    { id: 'geo2-paramaribo', a: 'Paramaribo', alts: [], kind: 'a capital in South America', q: [
      'This is the capital of Suriname.',
      'Dutch is the official language of only one country in South America, and this is its capital.',
      'The colonial center of this capital on South America’s north coast is a World Heritage Site, known for its wooden buildings.'],
      why: 'Suriname was a Dutch colony and became independent in 1975. Close to half of its people live in or around this city.' },
    { id: 'geo2-addis', a: 'Addis Ababa', alts: ['addis abeba', 'adis ababa', 'addis'], kind: 'a capital in Africa', q: [
      'This is the capital of Ethiopia.',
      'The African Union has its headquarters in this city.',
      'This capital’s name means “new flower” in Amharic.'],
      why: 'Emperor Menelik II founded it in the 1880s. Hook: A for Addis, A for African Union.' },
    { id: 'geo2-quito', a: 'Quito', alts: [], no: ['guayaquil'], kind: 'a capital in South America', q: [
      'This is the capital of Ecuador.',
      'Of all the world’s national capitals, this one is closest to the equator.',
      'In 1978, this Andean capital and Kraków became the first two cities on the World Heritage List.'],
      why: 'Ecuador is the Spanish word for “equator.” The city is more than 9,000 feet up, so it stays cool anyway.' },
    { id: 'geo2-brasilia', a: 'Brasília', alts: [], no: ['brazil', 'rio de janeiro', 'sao paulo'], kind: 'a capital in South America', q: [
      'This is the capital of Brazil.',
      'Oscar Niemeyer designed the white modern government buildings of this planned capital.',
      'From above, this capital’s layout looks like an airplane.'],
      why: 'It replaced Rio de Janeiro in 1960. Rio and São Paulo are bigger, so they are the usual wrong answers.' },
    { id: 'geo2-accra', a: 'Accra', alts: [], kind: 'a capital in Africa', pair: 'geo2-ouagadougou', q: [
      'This is the capital of Ghana.',
      'This city was the capital of Britain’s Gold Coast colony until independence in 1957.',
      'W. E. B. Du Bois, who helped found the NAACP, died in this African capital in 1963 and is buried there.'],
      why: 'Accra is on the coast of Ghana. Ouagadougou is inland, in Burkina Faso, the country just to the north.' },
    { id: 'geo2-georgetown', a: 'Georgetown', alts: [], kind: 'a capital in South America', pair: 'geo2-paramaribo', q: [
      'This is the capital of Guyana.',
      'English is the official language of only one country in South America, and this is its capital.',
      'This South American capital shares its name with a university in Washington, D.C.'],
      why: 'It was named for Britain’s King George III. Guyana was British, so Georgetown sounds English. Suriname, next door, was Dutch.' },
    { id: 'geo2-khartoum', a: 'Khartoum', alts: ['khartum'], kind: 'a capital in Africa', pair: 'geo2-addis', q: [
      'This is the capital of Sudan.',
      'The Blue Nile and the White Nile meet at this city.',
      'The British general Charles Gordon was killed in this city in 1885, when the Mahdi’s army captured it.'],
      why: 'The Blue Nile flows from Ethiopia, where Addis Ababa is, to Khartoum in Sudan. There it joins the White Nile.' },
    { id: 'geo2-bogota', a: 'Bogotá', alts: ['santa fe de bogota'], no: ['medellin'], kind: 'a capital in South America', pair: 'geo2-quito', q: [
      'This is the capital of Colombia.',
      'This city’s Gold Museum holds a huge collection of gold made before Columbus arrived.',
      'A church on the mountain of Monserrate looks down on this capital.'],
      why: 'Bogotá and Quito are both high in the Andes. Bogotá, more than 8,500 feet up, is Colombia’s capital. Quito, a little higher, is Ecuador’s.' },
    { id: 'geo2-abuja', a: 'Abuja', alts: [], no: ['lagos'], kind: 'a capital in Africa', pair: 'geo2-brasilia', q: [
      'This is the capital of Nigeria.',
      'This planned city replaced Lagos as the capital in 1991.',
      'The huge Aso Rock rises over the presidential complex in this African capital.'],
      why: 'Lagos is still far bigger. Abuja and Brasília were both built inland to replace a capital on the coast.' },
    { id: 'geo2-montevideo', a: 'Montevideo', alts: [], kind: 'a capital in South America', q: [
      'This is the capital of Uruguay.',
      'The first World Cup final was played in this city in 1930.',
      'This is the southernmost national capital in the Americas, a little farther south than Buenos Aires.'],
      why: 'Uruguay hosted that first World Cup and won the final against Argentina, its neighbor across the Río de la Plata.' },
    { id: 'geo2-dakar', a: 'Dakar', alts: [], no: ['dhaka', 'dacca'], kind: 'a capital in Africa', pair: 'geo2-accra', q: [
      'This is the capital of Senegal.',
      'A famous off-road rally that used to start in Paris is named for this city.',
      'This port is the westernmost city on the African mainland.'],
      why: 'Dakar, in Senegal, is on Africa’s western tip. Accra, in Ghana, is on the coast farther east. Dhaka, with an H, is the capital of Bangladesh.' } ] }
] });
