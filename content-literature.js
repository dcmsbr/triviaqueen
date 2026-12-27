// Literature. One fact per line group; the format is explained in README.md.
ADD({ track: 'lit', name: 'Literature', blocks: [
  { id: 'lit1', name: 'Novels, poets and Shakespeare', facts: [
    { id: 'lit1-emily', a: 'Emily Brontë', alts: ['emily'], no: ['charlotte bronte', 'anne bronte', 'emily dickinson'], kind: 'an author', q: [
      'This Brontë sister wrote Wuthering Heights.',
      'She created Heathcliff and Catherine Earnshaw.',
      'She published her only novel in 1847 under the name Ellis Bell.'],
      why: 'Wuthering Heights was her only novel. Hook: Emily and Earnshaw both start with E.' },
    { id: 'lit1-marquez', a: 'Gabriel García Márquez', alts: ['garcia marquez', 'marquez', 'gabo'], kind: 'an author', q: [
      'This Colombian wrote One Hundred Years of Solitude.',
      'He followed the Buendía family through the town of Macondo.',
      'Love in the Time of Cholera is by this Nobel-winning master of magical realism.'],
      why: 'He was a Colombian novelist who won the Nobel Prize in 1982. His invented town is Macondo.' },
    { id: 'lit1-macbeth', a: 'Macbeth', alts: [], kind: 'a Shakespeare play', q: [
      'This play has three witches and a queen who can’t wash a spot from her hand.',
      'Superstitious actors call this work “the Scottish play.”',
      'In this tragedy, a general murders King Duncan and takes his throne.'],
      why: 'Scotland, witches and guilt over a murdered king: any one of these points to Macbeth.' },
    { id: 'lit1-whitman', a: 'Walt Whitman', alts: ['whitman'], kind: 'a poet', q: [
      'This poet spent decades expanding Leaves of Grass.',
      'Song of Myself is by this American poet, who volunteered as a nurse in the Civil War.',
      'This poet mourned Abraham Lincoln in O Captain! My Captain!'],
      why: 'He wrote long, free-flowing lines about himself and America. Leaves of Grass first appeared in 1855.' },
    { id: 'lit1-eliot', a: 'George Eliot', alts: ['eliot', 'mary ann evans', 'marian evans', 'mary anne evans'], no: ['t s eliot', 'ts eliot'], kind: 'an author', q: [
      'This author subtitled Middlemarch “A Study of Provincial Life.”',
      'Born Mary Ann, this Victorian novelist published her books as “George.”',
      'Silas Marner and The Mill on the Floss are by this Victorian novelist.'],
      why: 'George was a woman, Mary Ann Evans. T. S. Eliot is a different writer, the poet of The Waste Land.' },
    { id: 'lit1-charlotte', a: 'Charlotte Brontë', alts: ['charlotte'], no: ['emily bronte', 'anne bronte'], kind: 'an author', pair: 'lit1-emily', q: [
      'This Brontë sister wrote Jane Eyre.',
      'She created Mr. Rochester and Thornfield Hall.',
      'She published under the name Currer Bell and outlived her sisters Emily and Anne.'],
      why: 'Charlotte wrote Jane Eyre, with Rochester. Emily wrote Wuthering Heights, with Heathcliff.' },
    { id: 'lit1-neruda', a: 'Pablo Neruda', alts: ['neruda'], kind: 'a poet', pair: 'lit1-marquez', q: [
      'This Chilean wrote Twenty Love Poems and a Song of Despair.',
      'This Nobel-winning poet was also a diplomat and a senator for Chile.',
      'The film Il Postino imagines this Chilean poet’s friendship with his mailman.'],
      why: 'Neruda was a poet from Chile. García Márquez was a novelist from Colombia.' },
    { id: 'lit1-hamlet', a: 'Hamlet', alts: [], kind: 'a Shakespeare play', pair: 'lit1-macbeth', q: [
      'This play is set at Elsinore Castle in Denmark.',
      'Ophelia, Polonius and Yorick’s skull all appear in this play.',
      'In this tragedy, a ghost asks his son to avenge his murder.'],
      why: 'Hamlet is Danish and hesitates to act. Macbeth is Scottish and acts too soon.' },
    { id: 'lit1-dickinson', a: 'Emily Dickinson', alts: ['dickinson'], no: ['emily bronte'], kind: 'a poet', pair: 'lit1-whitman', q: [
      'This poet lived a private life in Amherst, Massachusetts.',
      'She wrote nearly 1,800 poems, but only a few were published while she was alive.',
      'Short lines and many dashes are typical of this 19th-century American poet.'],
      why: 'She wrote short, private poems full of dashes. Whitman, writing at the same time, went long and public.' },
    { id: 'lit1-shelley', a: 'Mary Shelley', alts: ['shelley'], no: ['percy shelley', 'percy bysshe shelley'], kind: 'an author', pair: 'lit1-eliot', q: [
      'She wrote Frankenstein while still a teenager.',
      'A ghost story contest with Lord Byron near Lake Geneva led to this author’s most famous novel.',
      'Her mother was Mary Wollstonecraft, and her husband was a Romantic poet.'],
      why: 'She started Frankenstein in 1816 at 18, during a stay with Byron. Percy Shelley, the poet, was her husband.' },
    { id: 'lit1-austen', a: 'Jane Austen', alts: ['austen'], kind: 'an author', pair: 'lit1-charlotte', q: [
      'This novelist created Elizabeth Bennet and Mr. Darcy.',
      'Emma and Persuasion are by this English novelist.',
      'Her first published novel, Sense and Sensibility, was credited only to “A Lady.”'],
      why: 'Austen wrote witty novels about courtship in the 1810s. The Brontës wrote darker ones in the 1840s.' },
    { id: 'lit1-othello', a: 'Othello', alts: [], kind: 'a Shakespeare play', pair: 'lit1-hamlet', q: [
      'Iago is the villain of this play.',
      'A handkerchief convinces this title character that his wife has been unfaithful.',
      'In this tragedy, a Venetian general kills his wife, Desdemona.'],
      why: 'This is the jealousy play. Iago, Desdemona or a handkerchief will always point to it.' } ] },
  { id: 'lit2', name: 'World literature and modern classics', facts: [
    { id: 'lit2-tolstoy', a: 'Leo Tolstoy', alts: ['tolstoy', 'tolstoi'], kind: 'an author', q: [
      'This Russian wrote War and Peace.',
      'He created Anna Karenina, whose life ends at a train station.',
      'Napoleon’s invasion of Russia is at the center of this count’s longest novel.'],
      why: 'Count Tolstoy wrote huge novels about Russian society, in peace and in war.' },
    { id: 'lit2-achebe', a: 'Chinua Achebe', alts: ['achebe'], kind: 'an author', q: [
      'This Nigerian novelist wrote Things Fall Apart.',
      'He took the title of his 1958 novel from a poem by W. B. Yeats.',
      'He created Okonkwo, an Igbo man whose world changes when missionaries arrive.'],
      why: 'Things Fall Apart shows colonialism from the Igbo side. It is one of the most widely read African novels.' },
    { id: 'lit2-kafka', a: 'Franz Kafka', alts: ['kafka'], kind: 'an author', q: [
      'In a story by this author, Gregor Samsa wakes up as a giant insect.',
      'This Prague writer asked his friend Max Brod to burn his unpublished work.',
      'The Trial, about a man arrested for a crime no one will name, is by this author.'],
      why: 'He lived in Prague and wrote in German. “Kafkaesque” means trapped in a nightmare of bureaucracy.' },
    { id: 'lit2-cervantes', a: 'Miguel de Cervantes', alts: ['cervantes'], kind: 'an author', q: [
      'This Spaniard wrote Don Quixote.',
      'He lost the use of his left hand at the Battle of Lepanto.',
      'Sancho Panza and a horse named Rocinante are this author’s creations.'],
      why: 'Don Quixote, published in 1605 and 1615, is often called the first modern novel.' },
    { id: 'lit2-woolf', a: 'Virginia Woolf', alts: ['woolf', 'virginia wolf', 'virginia wolfe'], kind: 'an author', q: [
      'This English modernist wrote Mrs Dalloway.',
      'She argued that a woman who writes fiction needs money and a room of her own.',
      'To the Lighthouse is by this member of the Bloomsbury Group.'],
      why: 'She wrote from inside her characters’ thoughts, a style usually called stream of consciousness.' },
    { id: 'lit2-dostoevsky', a: 'Fyodor Dostoevsky', alts: ['dostoevsky', 'dostoyevsky', 'dostoevski', 'dostoyevski'], kind: 'an author', pair: 'lit2-tolstoy', q: [
      'This Russian wrote Crime and Punishment.',
      'He created Raskolnikov, a student who kills a pawnbroker.',
      'His last novel follows Dmitri, Ivan and Alyosha, the brothers Karamazov.'],
      why: 'Dostoevsky goes inside one guilty mind. Tolstoy covers whole societies.' },
    { id: 'lit2-morrison', a: 'Toni Morrison', alts: ['morrison'], kind: 'an author', pair: 'lit2-woolf', q: [
      'This American novelist wrote Beloved.',
      'In 1993 she became the first Black woman to win the Nobel Prize in Literature.',
      'Song of Solomon and The Bluest Eye are by this author, who was born in Ohio.'],
      why: 'Beloved, about a mother who escaped slavery, won the 1988 Pulitzer Prize.' },
    { id: 'lit2-camus', a: 'Albert Camus', alts: ['camus'], kind: 'an author', pair: 'lit2-kafka', q: [
      'This French writer, born in Algeria, wrote The Stranger.',
      'An epidemic closes off the city of Oran in his 1947 novel.',
      'He imagined Sisyphus as happy in an essay on the absurd.'],
      why: 'Camus wrote in French about Algeria and the absurd. Kafka wrote in German about faceless power.' },
    { id: 'lit2-homer', a: 'Homer', alts: [], kind: 'a poet', q: [
      'The Iliad and the Odyssey are credited to this ancient Greek.',
      'Tradition says this epic poet was blind.',
      'He told of the anger of Achilles and the long journey home of Odysseus.'],
      why: 'The Iliad covers the Trojan War, and the Odyssey covers the trip home. Both are Greek.' },
    { id: 'lit2-borges', a: 'Jorge Luis Borges', alts: ['borges'], kind: 'an author', pair: 'lit1-marquez', q: [
      'This Argentine wrote the short story collection Ficciones.',
      'Labyrinths, mirrors and endless libraries fill the stories of this Buenos Aires writer.',
      'He became director of Argentina’s National Library as he was losing his sight.'],
      why: 'Borges was from Argentina and wrote puzzle-like short stories. García Márquez was from Colombia and wrote novels.' },
    { id: 'lit2-margarita', a: 'The Master and Margarita', alts: ['master and margarita', 'master margarita'], kind: 'a novel', pair: 'lit2-dostoevsky', q: [
      'In this Russian novel, the Devil visits Moscow with a huge talking cat.',
      'Mikhail Bulgakov wrote this satire in secret under Stalin.',
      'This novel, not published until the 1960s, moves between Soviet Moscow and the Jerusalem of Pontius Pilate.'],
      why: 'Bulgakov died in 1940, and the book came out more than 25 years later. A talking cat in Moscow is the giveaway.' },
    { id: 'lit2-virgil', a: 'Virgil', alts: ['vergil'], kind: 'a poet', pair: 'lit2-homer', q: [
      'This Roman poet wrote the Aeneid.',
      'He guides Dante through Hell in the Divine Comedy.',
      'His epic follows a Trojan hero whose descendants found Rome.'],
      why: 'Virgil is Roman and tells of Aeneas. Homer is Greek and tells of Achilles and Odysseus.' } ] }
] });
