// World history. One fact per line group; the format is explained in README.md.
ADD({ track: 'wh', name: 'World history', blocks: [
  { id: 'wh1', name: 'Rulers, treaties and turning points', facts: [
    { id: 'wh1-magnacarta', a: 'Magna Carta', alts: ['magna charta'], kind: 'a document', q: [
      'King John agreed to this charter at Runnymede in 1215.',
      'English barons made their king accept this document, which put limits on his power.',
      'The Latin name of this English document means “Great Charter.”'],
      why: 'It is remembered for the idea that even a king has to follow the law.' },
    { id: 'wh1-kublai', a: 'Kublai Khan', alts: ['kublai', 'kubilai', 'khubilai', 'kubla', 'kubla khan'], kind: 'a ruler', q: [
      'This grandson of Genghis founded China’s Yuan dynasty.',
      'Marco Polo said he worked for this Mongol emperor.',
      'Coleridge wrote a dreamlike poem about this ruler’s “pleasure-dome” at Xanadu.'],
      why: 'Genghis built the Mongol Empire. Kublai, his grandson, ruled China from what is now Beijing.' },
    { id: 'wh1-toussaint', a: 'Toussaint Louverture', alts: ['toussaint', 'louverture', "l'ouverture", "toussaint l'ouverture"], kind: 'a leader', q: [
      'Born into slavery, he led the Haitian Revolution and died in a French prison in 1803.',
      'This general took control of Saint-Domingue, France’s richest colony in the Caribbean.',
      'This revolutionary’s chosen last name comes from the French word for “opening.”'],
      why: 'He was captured in 1802. Jean-Jacques Dessalines finished the war and declared Haiti independent in 1804.' },
    { id: 'wh1-westphalia', a: 'Peace of Westphalia', alts: ['westphalia', 'treaty of westphalia'], kind: 'a treaty', q: [
      'This 1648 peace settlement ended the Thirty Years’ War.',
      'The modern idea of independent, sovereign states is often traced to this settlement, reached in Münster and Osnabrück.',
      'Spain recognized Dutch independence in this 1648 settlement, named for a region of Germany.'],
      why: 'The Thirty Years’ War ran from 1618 to 1648. The talks took place in two towns in Westphalia.' },
    { id: 'wh1-sejong', a: 'King Sejong', alts: ['sejong', 'sejong the great', 'king sejong the great'], kind: 'a ruler', q: [
      'This Korean king oversaw the creation of the Hangul alphabet in the 1440s.',
      'A golden statue of this Joseon king sits in Seoul’s Gwanghwamun Square.',
      'This king is on South Korea’s 10,000-won bill.'],
      why: 'Before Hangul, Koreans wrote with Chinese characters, which few people had time to learn.' },
    { id: 'wh1-hastings', a: 'Battle of Hastings', alts: ['hastings'], kind: 'a battle', pair: 'wh1-magnacarta', q: [
      'William the Conqueror won England in this 1066 battle.',
      'King Harold died in this battle, which is shown on the Bayeux Tapestry.',
      'This battle put a Norman on the English throne.'],
      why: 'In 1066 the Normans take England. In 1215, about 150 years later, King John accepts Magna Carta.' },
    { id: 'wh1-genghis', a: 'Genghis Khan', alts: ['genghis', 'chinggis khan', 'chingis khan'], kind: 'a ruler', pair: 'wh1-kublai', q: [
      'This ruler united the Mongols and founded their empire.',
      'This conqueror was born with the name Temüjin.',
      'This conqueror died in 1227, and no one has ever found his tomb.'],
      why: 'Genghis came first and united the tribes in 1206. His grandson Kublai ruled China.' },
    { id: 'wh1-bolivar', a: 'Simón Bolívar', alts: ['bolivar'], no: ['bolivia'], kind: 'a leader', pair: 'wh1-toussaint', q: [
      'This leader from Caracas helped free much of South America from Spain.',
      'He is known in South America as El Libertador, “the Liberator.”',
      'Bolivia is named for this general.'],
      why: 'Bolívar fought Spain in South America. Toussaint fought in the French colony that became Haiti.' },
    { id: 'wh1-versailles', a: 'Treaty of Versailles', alts: ['versailles'], kind: 'a treaty', pair: 'wh1-westphalia', q: [
      'This 1919 treaty made Germany accept responsibility for World War I.',
      'Germany signed this treaty in the Hall of Mirrors.',
      'The US Senate refused to approve this treaty, which set up the League of Nations.'],
      why: 'Westphalia ended the Thirty Years’ War in 1648. Versailles ended the war with Germany in 1919.' },
    { id: 'wh1-meiji', a: 'Meiji Restoration', alts: ['meiji'], kind: 'an event', q: [
      'This 1868 event ended the rule of the shoguns and returned power to Japan’s emperor.',
      'In the same year as this event, the city of Edo was renamed Tokyo.',
      'After this event, named for its emperor, Japan quickly built railways, factories and a modern army.'],
      why: 'Meiji means “enlightened rule.” It began Japan’s rapid change into an industrial power.' },
    { id: 'wh1-vienna', a: 'Congress of Vienna', alts: ['vienna'], kind: 'a meeting', pair: 'wh1-versailles', q: [
      'This meeting of 1814 and 1815 redrew the map of Europe after Napoleon.',
      'Austria’s Prince Metternich led this gathering of diplomats.',
      'Napoleon escaped from Elba while this peace conference was still going on.'],
      why: 'Vienna settled Europe after Napoleon. Versailles settled it, badly, after World War I.' },
    { id: 'wh1-polo', a: 'Marco Polo', alts: ['polo'], kind: 'a traveler', pair: 'wh1-kublai', q: [
      'This merchant from Venice described his years in China in a famous book.',
      'This traveler told his story to a fellow prisoner in Genoa, who wrote it down.',
      'Children call out this traveler’s name in a swimming pool game.'],
      why: 'Marco Polo was the visitor, and Kublai Khan was the ruler he said he served.' } ] },
  { id: 'wh2', name: 'Ancient rulers and modern revolutions', facts: [
    { id: 'wh2-caesar', a: 'Julius Caesar', alts: ['caesar'], no: ['augustus caesar', 'caesar augustus'], kind: 'a leader', q: [
      'This Roman was stabbed to death on the Ides of March.',
      'He started a civil war by crossing the Rubicon in 49 BC.',
      'This general, who conquered Gaul, is credited with the words “I came, I saw, I conquered.”'],
      why: 'He was dictator of Rome but never emperor. His adopted son became the first emperor.' },
    { id: 'wh2-hammurabi', a: 'Hammurabi', alts: [], kind: 'a ruler', q: [
      'This Babylonian king issued one of the oldest sets of written laws that survives.',
      'This king’s laws are carved on a black stone pillar now in the Louvre.',
      'The rule of “an eye for an eye” appears in this king’s code.'],
      why: 'His code has close to 300 laws. A few older codes survive, but his is the famous one.' },
    { id: 'wh2-alexander', a: 'Alexander the Great', alts: ['alexander', 'alexander of macedon', 'alexander iii of macedon'], no: ['alexander hamilton', 'alexander graham bell'], kind: 'a ruler', q: [
      'This Macedonian king conquered Persia and died in Babylon at 32.',
      'Aristotle was the teacher of this future conqueror.',
      'Legend says this king solved the Gordian knot by cutting it with his sword.'],
      why: 'He built an empire from Greece to India in about ten years, and named a great Egyptian port after himself.' },
    { id: 'wh2-robespierre', a: 'Maximilien Robespierre', alts: ['robespierre'], kind: 'a leader', q: [
      'This lawyer led France’s Reign of Terror.',
      'This leading member of the Committee of Public Safety went to the guillotine himself in July 1794.',
      'Admirers called this Jacobin leader “the Incorruptible.”'],
      why: 'About 17,000 people were officially executed during the Terror. In the end, he was too.' },
    { id: 'wh2-lenin', a: 'Vladimir Lenin', alts: ['lenin'], kind: 'a leader', q: [
      'This Bolshevik leader took power in Russia’s October Revolution of 1917.',
      'In 1917, Germany let this revolutionary cross the country by train to get home to Russia.',
      'This leader’s preserved body lies in a tomb on Red Square.'],
      why: 'Germany hoped he would take Russia out of World War I, and he did. Quizzes often call his ride the “sealed train.”' },
    { id: 'wh2-augustus', a: 'Augustus', alts: ['octavian', 'augustus caesar', 'caesar augustus'], kind: 'a ruler', pair: 'wh2-caesar', q: [
      'He was the first Roman emperor.',
      'His forces defeated Antony and Cleopatra at Actium.',
      'The eighth month of the year is named for this Roman ruler.'],
      why: 'He was born Octavian, Julius Caesar’s great-nephew and adopted son. July is Julius and August is Augustus.' },
    { id: 'wh2-ashoka', a: 'Ashoka', alts: ['asoka', 'ashoka the great'], kind: 'a ruler', pair: 'wh2-hammurabi', q: [
      'This Indian emperor turned to Buddhism after a bloody war against Kalinga.',
      'This Maurya emperor had his messages to the people carved on rocks and pillars.',
      'The four lions on India’s national emblem come from a pillar put up by this emperor.'],
      why: 'Both rulers put words in stone: Hammurabi carved laws in Babylon, and Ashoka carved moral advice across India.' },
    { id: 'wh2-hannibal', a: 'Hannibal', alts: ['hannibal barca'], no: ['hannibal lecter'], kind: 'a general', pair: 'wh2-alexander', q: [
      'This general took war elephants over the Alps to attack Rome.',
      'This general from Carthage destroyed a Roman army at Cannae in 216 BC.',
      'Scipio defeated this general at Zama in 202 BC.'],
      why: 'Hannibal of Carthage fought Rome and finally lost. Alexander of Macedon lived a century earlier and fought Persia.' },
    { id: 'wh2-napoleon', a: 'Napoleon Bonaparte', alts: ['napoleon', 'bonaparte', 'napoleon i'], no: ['napoleon iii', 'louis napoleon'], kind: 'a ruler', pair: 'wh2-robespierre', q: [
      'He crowned himself emperor of the French in 1804.',
      'This ruler, born in Corsica, was finally defeated at Waterloo.',
      'He spent his last years as a prisoner on the island of Saint Helena.'],
      why: 'Robespierre’s Terror came first, in 1793 and 1794. Napoleon took power in 1799.' },
    { id: 'wh2-stalin', a: 'Joseph Stalin', alts: ['stalin', 'josef stalin'], kind: 'a leader', pair: 'wh2-lenin', q: [
      'This Soviet dictator led the country through World War II.',
      'Born in Georgia, he took a name based on the Russian word for steel.',
      'He met Roosevelt and Churchill at Yalta in 1945.'],
      why: 'Lenin led the revolution and died in 1924. Stalin took over and ruled until 1953.' },
    { id: 'wh2-constantine', a: 'Constantine', alts: ['constantine the great', 'constantine i'], no: ['constantinople'], kind: 'a ruler', pair: 'wh2-augustus', q: [
      'He was the first Roman emperor to become a Christian.',
      'In 330 he made Byzantium his new capital, and the city took his name.',
      'Before the Battle of the Milvian Bridge, this emperor is said to have seen a cross in the sky.'],
      why: 'Augustus was the first emperor. Constantine, three centuries later, was the first Christian one. His city is now Istanbul.' },
    { id: 'wh2-musa', a: 'Mansa Musa', alts: ['musa', 'musa i', 'mansa musa i'], kind: 'a ruler', q: [
      'This ruler of Mali spent so much gold in Cairo that its price fell.',
      'This West African emperor’s 1324 pilgrimage to Mecca made him famous.',
      'Often called one of the richest people in history, this emperor helped make Timbuktu a center of learning.'],
      why: 'Mansa is a title that means “king” or “emperor.” Mali’s gold mines paid for it all.' } ] }
] });
