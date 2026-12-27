// Myth and religion. One fact per line group; the format is explained in README.md.
ADD({ track: 'myth', name: 'Myth and religion', blocks: [
  { id: 'myth1', name: 'Heroes, Muses and gods of four cultures', facts: [
    { id: 'myth1-perseus', a: 'Perseus', alts: [], kind: 'a Greek hero', q: [
      'This hero cut off the head of Medusa.',
      'This hero rescued Andromeda from a sea monster.',
      'This son of Zeus and Danaë used a polished shield as a mirror so he wouldn’t turn to stone.'],
      why: 'He looked only at Medusa’s reflection. Medusa belongs to Perseus, and the twelve labors belong to Hercules.' },
    { id: 'myth1-ganesha', a: 'Ganesha', alts: ['ganesh', 'ganapati'], kind: 'a Hindu god', q: [
      'This Hindu god has the head of an elephant.',
      'Many Hindus pray to this “remover of obstacles” before starting something new.',
      'This son of Shiva and Parvati is often shown with a mouse.'],
      why: 'The elephant head is the giveaway. He is the god of beginnings, so he is honored first.' },
    { id: 'myth1-maat', a: 'Ma’at', alts: ['maat', 'mayet'], kind: 'an Egyptian goddess', q: [
      'The dead had their hearts weighed against this Egyptian goddess’s feather.',
      'This Egyptian goddess stood for truth, justice and order.',
      'This goddess wears an ostrich feather on her head, and her name was also the Egyptian word for truth.'],
      why: 'A heart lighter than her feather had told the truth. Feather means Ma’at.' },
    { id: 'myth1-yggdrasil', a: 'Yggdrasil', alts: ['yggdrasill'], kind: 'a thing in Norse myth', q: [
      'This giant ash tree connects the worlds of Norse myth.',
      'Odin hung from this tree for nine nights to learn the runes.',
      'A squirrel named Ratatoskr runs up and down this tree carrying insults.'],
      why: 'It is the world tree. The name is usually read as “Odin’s horse,” a poetic way of saying his gallows.' },
    { id: 'myth1-clio', a: 'Clio', alts: ['kleio'], kind: 'a Muse', q: [
      'She is the Greek Muse of history.',
      'The advertising industry named an award after this Muse of history.',
      'A scroll identifies this Muse, whose subject is the past.'],
      why: 'There were nine Muses. Clio keeps the scroll of history.' },
    { id: 'myth1-hercules', a: 'Hercules', alts: ['heracles', 'herakles'], kind: 'a Greek hero', pair: 'myth1-perseus', q: [
      'This hero completed twelve labors.',
      'This hero killed the Nemean lion and wore its skin.',
      'As a baby, this son of Zeus strangled two snakes in his cradle.'],
      why: 'Lion skin, club and twelve labors all mean Hercules. The Greeks called him Heracles.' },
    { id: 'myth1-vishnu', a: 'Vishnu', alts: [], kind: 'a Hindu god', pair: 'myth1-ganesha', q: [
      'This Hindu god is known as the preserver.',
      'Rama and Krishna are avatars of this Hindu god.',
      'This Hindu god rests on a great serpent and rides the birdlike Garuda.'],
      why: 'Vishnu comes to Earth in different forms, called avatars, when the world needs saving. No elephant head.' },
    { id: 'myth1-isis', a: 'Isis', alts: [], kind: 'an Egyptian goddess', pair: 'myth1-maat', q: [
      'This Egyptian goddess brought her murdered husband, Osiris, back to life.',
      'This Egyptian goddess is the mother of the falcon-headed god Horus.',
      'This Egyptian goddess, often shown nursing her son, was worshipped as far away as Roman London.'],
      why: 'Isis is the devoted wife and mother. Iris, one letter away, is the Greek goddess of the rainbow.' },
    { id: 'myth1-amaterasu', a: 'Amaterasu', alts: ['amaterasu omikami'], kind: 'a Japanese goddess', q: [
      'This Japanese sun goddess once hid in a cave and left the world dark.',
      'By tradition, Japan’s emperors descend from this goddess.',
      'The Ise Grand Shrine is dedicated to this Shinto goddess.'],
      why: 'Her name means shining in heaven. The other gods lured her out of the cave with a dance and a mirror.' },
    { id: 'myth1-ragnarok', a: 'Ragnarok', alts: [], kind: 'an event', pair: 'myth1-yggdrasil', q: [
      'In this final battle, most of the Norse gods die.',
      'The wolf Fenrir swallows Odin during this event.',
      'Wagner’s Götterdämmerung, or Twilight of the Gods, is based on this event in Norse myth.'],
      why: 'It is the end of the world in Norse myth, after which the world begins again.' },
    { id: 'myth1-theseus', a: 'Theseus', alts: [], kind: 'a Greek hero', pair: 'myth1-hercules', q: [
      'This hero killed the Minotaur.',
      'Ariadne gave this hero a ball of thread to find his way out of the Labyrinth.',
      'Philosophers ask if this hero’s ship is still the same ship once every plank has been replaced.'],
      why: 'Theseus gets the Minotaur, Perseus gets Medusa, and Hercules gets the labors.' },
    { id: 'myth1-calliope', a: 'Calliope', alts: ['kalliope'], kind: 'a Muse', pair: 'myth1-clio', q: [
      'She is the Greek Muse of epic poetry.',
      'A steam organ once heard at circuses and on riverboats shares its name with this Muse.',
      'This Muse was the mother of the musician Orpheus.'],
      why: 'Her name means “beautiful voice.” She inspires epics, and Clio records history.' } ] },
  { id: 'myth2', name: 'More gods, and kings of Israel', facts: [
    { id: 'myth2-athena', a: 'Athena', alts: ['athene'], kind: 'a Greek goddess', q: [
      'This goddess sprang fully grown from the head of Zeus.',
      'The Parthenon was built for this goddess.',
      'This goddess won a city from Poseidon by giving it an olive tree.'],
      why: 'She is the goddess of wisdom and war strategy. Athens is named for her.' },
    { id: 'myth2-loki', a: 'Loki', alts: [], kind: 'a Norse god', q: [
      'This Norse trickster tricked a blind god into killing Baldur.',
      'The wolf Fenrir and Hel, ruler of the dead, are children of this Norse figure.',
      'This shape-shifter once became a mare and gave birth to Odin’s eight-legged horse.'],
      why: 'If something goes wrong for the Norse gods, he is usually behind it.' },
    { id: 'myth2-anubis', a: 'Anubis', alts: [], kind: 'an Egyptian god', q: [
      'This Egyptian god has the head of a jackal.',
      'This was the Egyptian god of mummification.',
      'This Egyptian god led the dead to the scales where their hearts were weighed.'],
      why: 'Jackals were seen around cemeteries, so a jackal god guarded the dead.' },
    { id: 'myth2-persephone', a: 'Persephone', alts: [], kind: 'a Greek goddess', q: [
      'Hades carried off this goddess to be his queen.',
      'Eating pomegranate seeds meant this goddess had to spend part of every year in the underworld.',
      'Greek myth explains winter through Demeter’s grief for this daughter.'],
      why: 'When she is below, her mother, Demeter, lets nothing grow. When she returns, it is spring.' },
    { id: 'myth2-david', a: 'David', alts: ['king david'], kind: 'a person in the Bible', q: [
      'This young shepherd killed Goliath with a sling.',
      'Tradition credits many of the Psalms to this king of Israel.',
      'Michelangelo carved this biblical figure as a marble giant about 17 feet tall.'],
      why: 'He was a shepherd, a musician and then a king who made Jerusalem his capital.' },
    { id: 'myth2-artemis', a: 'Artemis', alts: [], kind: 'a Greek goddess', pair: 'myth2-athena', q: [
      'This Greek goddess of the hunt was the twin sister of Apollo.',
      'The temple of this goddess at Ephesus was one of the Seven Wonders of the Ancient World.',
      'NASA named its program to return astronauts to the Moon after this goddess.'],
      why: 'Apollo’s twin gave her name to the program that follows Apollo. The Romans called her Diana.' },
    { id: 'myth2-baldur', a: 'Baldur', alts: ['balder', 'baldr'], kind: 'a Norse god', pair: 'myth2-loki', q: [
      'This Norse god was killed with a piece of mistletoe.',
      'Frigg made almost everything in the world promise not to hurt this son of hers.',
      'This beloved Norse god was killed by his blind brother.'],
      why: 'Frigg skipped the mistletoe because it seemed too small to matter. Loki found out.' },
    { id: 'myth2-osiris', a: 'Osiris', alts: [], kind: 'an Egyptian god', pair: 'myth2-anubis', q: [
      'This Egyptian god ruled the underworld.',
      'This Egyptian god was murdered by his brother Set.',
      'This Egyptian god is often shown wrapped like a mummy, with green skin.'],
      why: 'Osiris rules the dead. Anubis, with the jackal head, prepares them and guides them there.' },
    { id: 'myth2-orpheus', a: 'Orpheus', alts: [], kind: 'a person in Greek myth', pair: 'myth2-persephone', q: [
      'This musician looked back and lost his wife, Eurydice, forever.',
      'This musician’s lyre could charm animals, trees and even Hades.',
      'The musical Hadestown retells this singer’s trip to the underworld.'],
      why: 'He could lead Eurydice out only if he didn’t look back at her. He did, just before the end.' },
    { id: 'myth2-solomon', a: 'Solomon', alts: ['king solomon'], kind: 'a person in the Bible', pair: 'myth2-david', q: [
      'This king of Israel offered to cut a baby in half to find out who its mother was.',
      'In the Bible, this king built the first Temple in Jerusalem.',
      'The Queen of Sheba visited this king to test his wisdom.'],
      why: 'David fought Goliath and made Jerusalem his capital. Solomon, his son, was the wise one who built the Temple.' },
    { id: 'myth2-hermes', a: 'Hermes', alts: [], no: ['mercury'], kind: 'a Greek god', q: [
      'This messenger of the Greek gods wore winged sandals.',
      'This Greek god carried the caduceus, a staff with two snakes.',
      'The Romans called this Greek god Mercury.'],
      why: 'The fastest god became Mercury in Rome, and the fastest planet got that name.' },
    { id: 'myth2-shiva', a: 'Shiva', alts: ['siva'], kind: 'a Hindu god', pair: 'myth1-vishnu', q: [
      'This Hindu god is known as the destroyer.',
      'This Hindu god is often shown dancing in a ring of fire.',
      'This Hindu god has a third eye and is the father of Ganesha.'],
      why: 'Brahma creates, Vishnu preserves and Shiva destroys, so that the world can be made again.' } ] }
] });
