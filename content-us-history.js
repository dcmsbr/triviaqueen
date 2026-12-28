// US history. One fact per line group; the format is explained in README.md.
ADD({ track: 'ush', name: 'US history', blocks: [
  { id: 'ush1', name: 'Presidents, founders and rivals', facts: [
    { id: 'ush1-jefferson', a: 'Thomas Jefferson', alts: ['jefferson'], no: ['jefferson davis'], kind: 'a president', q: [
      'He was the main author of the Declaration of Independence.',
      'This president designed his own home, Monticello.',
      'His gravestone says he founded the University of Virginia, but not that he was president.'],
      why: 'He was the third president. He died on July 4, 1826, exactly 50 years after the Declaration was adopted, and John Adams died the same day.' },
    { id: 'ush1-jackson', a: 'Andrew Jackson', alts: ['jackson'], no: ['andrew johnson', 'stonewall jackson', 'thomas jackson'], kind: 'a president', q: [
      'This general won the Battle of New Orleans in 1815 and later became president.',
      'This president signed the Indian Removal Act of 1830, which led to the Trail of Tears.',
      'This tough president’s nickname was “Old Hickory.”'],
      why: 'His troops said he was as tough as hickory wood. He was president from 1829 to 1837 and is on the twenty-dollar bill.' },
    { id: 'ush1-hamilton', a: 'Alexander Hamilton', alts: ['hamilton'], no: ['alexander the great'], kind: 'a founder', q: [
      'He was the first US secretary of the treasury.',
      'Vice President Aaron Burr shot this rival in an 1804 duel.',
      'This founder, born on a Caribbean island, is on the ten-dollar bill.'],
      why: 'He set up the country’s finances and proposed its first national bank. He was never president.' },
    { id: 'ush1-lincoln', a: 'Abraham Lincoln', alts: ['lincoln', 'abe lincoln'], kind: 'a president', q: [
      'This president issued the Emancipation Proclamation.',
      'This president was shot at Ford’s Theatre in April 1865.',
      'This president began a short speech at a Pennsylvania cemetery with “Four score and seven years ago.”'],
      why: 'He was the 16th president and led the Union through the Civil War. He is on the penny and the five-dollar bill.' },
    { id: 'ush1-troosevelt', a: 'Theodore Roosevelt', alts: ['teddy roosevelt', 'tr'], no: ['roosevelt', 'franklin roosevelt', 'franklin d roosevelt', 'fdr'], kind: 'a president', q: [
      'He led the Rough Riders in the Spanish-American War and later became president.',
      'A stuffed toy is named for this president, who refused to shoot a captured bear on a 1902 hunting trip.',
      'At 42, he became the youngest US president in history.'],
      why: 'He was vice president until William McKinley was assassinated in 1901. John F. Kennedy, at 43, was the youngest ever elected.' },
    { id: 'ush1-madison', a: 'James Madison', alts: ['madison'], no: ['dolley madison', 'james monroe'], kind: 'a president', pair: 'ush1-jefferson', q: [
      'This president is known as the “Father of the Constitution.”',
      'He was president when British troops burned the White House.',
      'At about 5 feet 4 inches, he was the shortest US president.'],
      why: 'The British burned Washington in 1814, during the War of 1812. Jefferson wrote the Declaration in 1776, and Madison did the most to shape the Constitution in 1787.' },
    { id: 'ush1-ajohnson', a: 'Andrew Johnson', alts: ['johnson'], no: ['andrew jackson', 'lyndon johnson', 'lyndon b johnson', 'lbj'], kind: 'a president', pair: 'ush1-jackson', q: [
      'He became president when Abraham Lincoln was assassinated.',
      'He was the first US president to be impeached.',
      'This president had been a tailor in Tennessee. In 1868 the Senate came one vote short of removing him.'],
      why: 'Jackson came first, in the 1830s. Johnson followed Lincoln in 1865 and fought with Congress over how to rebuild the South.' },
    { id: 'ush1-wilson', a: 'Woodrow Wilson', alts: ['wilson'], kind: 'a president', q: [
      'This president led the United States through World War I.',
      'This president’s Fourteen Points were his plan for peace after a world war.',
      'He was president of Princeton University before he was president of the United States.'],
      why: 'He won the Nobel Peace Prize for helping to create the League of Nations, but the US Senate voted against joining it.' },
    { id: 'ush1-davis', a: 'Jefferson Davis', alts: ['davis', 'jeff davis'], no: ['thomas jefferson', 'jefferson'], kind: 'a leader', pair: 'ush1-lincoln', q: [
      'He was the president of the Confederate States.',
      'This Mississippi senator had been US secretary of war before he led the South in the Civil War.',
      'Union soldiers captured this leader in Georgia in May 1865.'],
      why: 'Lincoln led the Union and Davis led the Confederacy. Both were born in Kentucky, less than a year apart.' },
    { id: 'ush1-fdr', a: 'Franklin D. Roosevelt', alts: ['franklin roosevelt', 'franklin delano roosevelt', 'fdr'], no: ['roosevelt', 'theodore roosevelt', 'teddy roosevelt', 'eleanor roosevelt'], kind: 'a president', pair: 'ush1-troosevelt', q: [
      'He is the only US president who was elected four times.',
      'This president spoke to Americans by radio in his “fireside chats.”',
      'In 1933 this new president said the only thing to fear was “fear itself.”'],
      why: 'Theodore was president from 1901 to 1909. Franklin, a distant cousin, was president from 1933 to 1945, through the Depression and most of World War II.' },
    { id: 'ush1-monroe', a: 'James Monroe', alts: ['monroe'], no: ['james madison', 'marilyn monroe'], kind: 'a president', pair: 'ush1-madison', q: [
      'This president’s 1823 “doctrine” told Europe to stay out of the Americas.',
      'The capital of Liberia is named for this president.',
      'This president’s time in office is known as the “Era of Good Feelings.”'],
      why: 'Madison, the fourth president, shaped the Constitution. Monroe, the fifth, gave his name to a doctrine and to the city of Monrovia.' },
    { id: 'ush1-franklin', a: 'Benjamin Franklin', alts: ['franklin', 'ben franklin'], no: ['franklin pierce', 'franklin roosevelt'], kind: 'a founder', pair: 'ush1-hamilton', q: [
      'This founder wrote and published Poor Richard’s Almanack.',
      'He is on the hundred-dollar bill, though he was never president.',
      'He is the only person who signed the Declaration of Independence, the 1783 peace treaty with Britain and the Constitution.'],
      why: 'He also invented the lightning rod and bifocals. Hamilton is on the ten and Franklin is on the hundred, and neither was ever president.' } ] },
  { id: 'ush2', name: 'Colonies, land deals, battles and court cases', facts: [
    { id: 'ush2-louisiana', a: 'Louisiana Purchase', alts: ['louisiana', 'louisiana territory'], kind: 'a land deal', q: [
      'In this 1803 deal, the United States bought a huge area of land from France.',
      'This deal almost doubled the size of the United States.',
      'James Monroe and Robert Livingston were sent to buy New Orleans and came back with this much bigger deal.'],
      why: 'Napoleon’s government sold it for $15 million, less than three cents an acre. Jefferson was president.' },
    { id: 'ush2-tubman', a: 'Harriet Tubman', alts: ['tubman'], no: ['harriet beecher stowe', 'sojourner truth'], kind: 'a person', q: [
      'She was the most famous “conductor” on the Underground Railroad.',
      'People she led out of slavery called this woman “Moses.”',
      'In 1863 she guided a Union raid on the Combahee River that freed more than 700 people.'],
      why: 'After escaping from slavery herself, she went back to Maryland about 13 times and brought out about 70 people.' },
    { id: 'ush2-jamestown', a: 'Jamestown', alts: ['jamestown virginia', 'jamestown colony'], kind: 'a colony', q: [
      'Founded in 1607, this was the first permanent English settlement in America.',
      'Captain John Smith was a leader of this Virginia settlement.',
      'Most of the people in this settlement died in the “Starving Time,” the winter of 1609 to 1610.'],
      why: 'Like the river beside it, it was named for King James I. Growing tobacco finally made the colony pay.' },
    { id: 'ush2-gettysburg', a: 'Battle of Gettysburg', alts: ['gettysburg'], no: ['gettysburg address'], kind: 'a battle', q: [
      'This battle in Pennsylvania in July 1863 was the bloodiest of the Civil War.',
      'Pickett’s Charge failed on the third and last day of this battle.',
      'General George Meade’s army stopped Robert E. Lee’s second invasion of the North in this battle.'],
      why: 'It is often called the turning point of the war. Lincoln gave his famous address at its new cemetery that November.' },
    { id: 'ush2-brown', a: 'Brown v. Board of Education', alts: ['brown v board', 'brown vs board of education', 'brown vs board', 'brown versus board of education', 'brown', 'brown v board of education of topeka'], no: ['john brown'], kind: 'a Supreme Court case', q: [
      'In this 1954 case, the Supreme Court ruled that segregated public schools were unconstitutional.',
      'Thurgood Marshall argued this case, then joined the Supreme Court himself 13 years later.',
      'This case began when a father in Topeka, Kansas, couldn’t send his daughter to the school closest to home.'],
      why: 'All nine justices agreed that separate schools could never be equal. The father was Oliver Brown, and his daughter was Linda.' },
    { id: 'ush2-alaska', a: 'Alaska Purchase', alts: ['alaska', 'purchase of alaska'], kind: 'a land deal', pair: 'ush2-louisiana', q: [
      'In this 1867 deal, the United States bought a huge area of land from Russia.',
      'Critics called this deal “Seward’s Folly,” after the secretary of state who made it.',
      'This deal cost $7.2 million, or about two cents an acre.'],
      why: 'Louisiana came from France in 1803, and Alaska came from Russia in 1867. Later gold and oil made the “folly” look like a bargain.' },
    { id: 'ush2-douglass', a: 'Frederick Douglass', alts: ['douglass', 'frederick douglas'], no: ['stephen douglas', 'stephen a douglas'], kind: 'a person', pair: 'ush2-tubman', q: [
      'After escaping from slavery, he started an antislavery newspaper called The North Star.',
      'In 1852 this speaker asked what the Fourth of July means to a slave.',
      'He was the most photographed American of the 19th century.'],
      why: 'Douglass and Tubman were both born into slavery in Maryland and escaped. Tubman led people out, and Douglass fought slavery with speeches and books.' },
    { id: 'ush2-plymouth', a: 'Plymouth Colony', alts: ['plymouth', 'plimoth', 'new plymouth'], no: ['massachusetts bay', 'massachusetts bay colony'], kind: 'a colony', pair: 'ush2-jamestown', q: [
      'The Pilgrims who sailed on the Mayflower founded this colony in 1620.',
      'The 1621 harvest feast often called the first Thanksgiving took place in this colony.',
      'William Bradford was governor of this colony for about 30 years.'],
      why: 'Jamestown came first, in Virginia in 1607. Plymouth followed in 1620, in what is now Massachusetts.' },
    { id: 'ush2-antietam', a: 'Battle of Antietam', alts: ['antietam', 'sharpsburg', 'battle of sharpsburg'], kind: 'a battle', pair: 'ush2-gettysburg', q: [
      'This September 1862 battle was the bloodiest single day in American history.',
      'Lincoln announced the Emancipation Proclamation five days after this battle.',
      'General George McClellan fought Robert E. Lee beside this Maryland creek.'],
      why: 'Antietam, in Maryland in 1862, ended Lee’s first invasion of the North. Gettysburg, in Pennsylvania in 1863, ended his second.' },
    { id: 'ush2-dredscott', a: 'Dred Scott v. Sandford', alts: ['dred scott', 'dred scott case', 'dred scott decision', 'scott v sandford', 'dred scott vs sandford'], no: ['winfield scott'], kind: 'a Supreme Court case', pair: 'ush2-brown', q: [
      'In this 1857 case, the Supreme Court ruled that Black Americans could not be citizens.',
      'In this case, a man sued for his freedom because he had lived in Illinois and the Wisconsin Territory.',
      'Chief Justice Roger Taney wrote the decision in this infamous case.'],
      why: 'The Fourteenth Amendment overturned it in 1868. Dred Scott (1857) denied rights to Black Americans, and Brown (1954) upheld them.' },
    { id: 'ush2-seneca', a: 'Seneca Falls Convention', alts: ['seneca falls'], kind: 'a meeting', q: [
      'This 1848 meeting in New York State was the first women’s rights convention.',
      'Elizabeth Cady Stanton’s Declaration of Sentiments was presented at this meeting.',
      'Frederick Douglass spoke up for women’s right to vote at this 1848 gathering.'],
      why: 'The Declaration of Sentiments was modeled on the Declaration of Independence, but says “all men and women are created equal.”' },
    { id: 'ush2-watergate', a: 'Watergate', alts: ['watergate scandal', 'watergate affair', 'watergate break in'], kind: 'a scandal', q: [
      'This scandal made Richard Nixon resign in 1974.',
      'This scandal began in June 1972, when burglars were caught in the Democratic Party’s offices in Washington.',
      'Reporters Bob Woodward and Carl Bernstein covered this scandal with help from a source called “Deep Throat.”'],
      why: 'It is named for the building complex where the break-in happened. Nixon is the only president who has resigned.' } ] }
] });
