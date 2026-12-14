'use strict';

/*
  TABULA content.
  THINKERS: who can sit at the table, with the short profile players read before choosing.
  DAYS: one entry per daily table. Each day has a panel of 3 thinkers (one per seat)
  and 3 dilemmas. Every dilemma has a ruling for every thinker on the panel.

  Seats: 'left', 'back' (behind the table, facing you) and 'right'. The player sits at the front.
*/

const THINKERS = {
  hobbes: {
    name: 'Thomas Hobbes',
    short: 'Hobbes',
    years: '1588–1679',
    place: 'England',
    title: 'The Philosopher of Order',
    color: '#8fa0c0',
    idea:
      "Hobbes lived through England's bloody civil war and decided the worst thing that can happen to people is chaos. " +
      "Without a strong government, he wrote, life is \"solitary, poor, nasty, brutish, and short.\" " +
      'So people hand power to a single sovereign who keeps the peace, and that power must never be divided or second-guessed by private citizens.',
    asks: 'Does this keep the peace?',
    work: 'Leviathan (1651)',
    tags: ['Social contract', 'Security first', 'Strong state'],
  },
  mill: {
    name: 'John Stuart Mill',
    short: 'Mill',
    years: '1806–1873',
    place: 'England',
    title: 'The Champion of Liberty',
    color: '#6f9be0',
    idea:
      'Mill believed the right choice is the one that brings the most happiness to the most people. ' +
      'He also fought hard for personal freedom. His harm principle says the government may limit what you do only to stop you harming others. ' +
      'He trusted open debate, and thought the truth wins when every idea can be heard.',
    asks: 'Does this harm others, and does it leave people free?',
    work: 'On Liberty (1859)',
    tags: ['Utilitarianism', 'Harm principle', 'Free speech'],
  },
  confucius: {
    name: 'Confucius',
    short: 'Confucius',
    years: '551–479 BCE',
    place: 'China',
    title: 'The Teacher of Virtue',
    color: '#e07a55',
    idea:
      'Confucius taught that a good society grows from good character, not from strict laws. ' +
      'Everyone has a role (ruler, official, parent, child), and harmony comes from each person filling theirs sincerely. ' +
      'Leaders should guide by moral example, and duty to family, above all to your parents, is the root of every other virtue.',
    asks: 'What would a person of good character do in their role?',
    work: 'The Analects',
    tags: ['Virtue', 'Family duty', 'Rule by example'],
  },
  /*
    Thinkers below have no finished pixel art yet. `sprite` describes a stand-in
    (sprites-hd.js builds it): dress 'robe' or 'coat', the robe/coat colour, hair colour
    and whether they have a beard. Once a thinker is drawn in HD_LOOKS, `sprite` is ignored.
  */
  kant: {
    name: 'Immanuel Kant',
    short: 'Kant',
    years: '1724–1804',
    place: 'Prussia',
    title: 'The Philosopher of Duty',
    color: '#c9a0dc',
    idea:
      "Kant believed right and wrong can't depend on how things turn out. Before you act, ask whether you could will everyone to act the same way; if not, it's wrong. " +
      'And never treat a person merely as a tool for your goals, because every human being has dignity. ' +
      'Kant held that some duties, like telling the truth, allow no exceptions at all.',
    asks: 'Could everyone do this? Am I using someone as a mere tool?',
    work: 'Groundwork of the Metaphysics of Morals (1785)',
    tags: ['Duty', 'Universal rules', 'Human dignity'],
    sprite: { dress: 'coat', coat: '#4a4058', hair: '#d8d4cc', beard: false },
  },
  laozi: {
    name: 'Laozi',
    short: 'Laozi',
    years: 'c. 6th century BCE (by tradition)',
    place: 'China',
    title: 'The Sage of the Way',
    color: '#7fbf9a',
    idea:
      'Laozi taught that the Tao, the natural Way of things, works quietly and without force. Water is soft, yet it wears away stone. ' +
      'The best rulers do as little as possible, and the more laws and orders a state piles up, the more thieves and trouble it gets. ' +
      'Little is known for certain about his life; the Tao Te Ching bears his name.',
    asks: 'What would happen if we did less?',
    work: 'Tao Te Ching',
    tags: ['The Way', 'Non-action', 'Simplicity'],
    sprite: { dress: 'robe', coat: '#3f6b55', hair: '#e8e4dc', beard: true },
  },
  machiavelli: {
    name: 'Niccolò Machiavelli',
    short: 'Machiavelli',
    years: '1469–1527',
    place: 'Florence',
    title: 'The Realist',
    color: '#d06060',
    idea:
      'Machiavelli served Florence as a diplomat in an age of wars and plots. He wrote about how power actually works, not how we wish it worked. ' +
      'A leader must protect the state, and that sometimes means doing what ordinary morality forbids, while still appearing good. ' +
      'What counts in the end is the result.',
    asks: 'Will this keep the state strong?',
    work: 'The Prince (1513)',
    tags: ['Realism', 'Power', 'Results'],
    sprite: { dress: 'coat', coat: '#7a2a2e', hair: '#2e2420', beard: false },
  },
  plato: {
    name: 'Plato',
    short: 'Plato',
    years: 'c. 427–347 BCE',
    place: 'Athens',
    title: 'The Seeker of Ideal Justice',
    color: '#d8c27a',
    idea:
      'Plato watched democratic Athens put his teacher Socrates to death, and came to distrust rule by the crowd. ' +
      'In the Republic he argued that a city should be run by those who truly know what is good: philosopher-rulers, trained for decades. ' +
      'Just as a ship should be steered by a trained navigator, not by whoever wins the passengers\' votes.',
    asks: 'Who actually knows what is best?',
    work: 'The Republic (c. 375 BCE)',
    tags: ['Rule by the wise', 'Justice', 'Education'],
    sprite: { dress: 'robe', coat: '#8a7a50', hair: '#9a9088', beard: true },
  },
  mozi: {
    name: 'Mozi',
    short: 'Mozi',
    years: 'c. 470–391 BCE',
    place: 'China',
    title: 'The Champion of Impartial Care',
    color: '#c8a870',
    idea:
      'Mozi was a craftsman turned thinker who challenged the followers of Confucius. We should care for everyone equally, he said, not just our own family and country. ' +
      'He judged every policy by one test: does it benefit the people? Lavish funerals, grand music and wars of conquest all failed it. ' +
      'His followers became famous as engineers who helped defend cities under attack.',
    asks: 'Does this benefit the people, all of them?',
    work: 'The Mozi',
    tags: ['Impartial care', 'Benefit to all', 'Against waste'],
    sprite: { dress: 'robe', coat: '#5a4a38', hair: '#2a2426', beard: true },
  },
  aristotle: {
    name: 'Aristotle',
    short: 'Aristotle',
    years: '384–322 BCE',
    place: 'Greece',
    title: 'The Philosopher of the Middle Way',
    color: '#6fb0c0',
    idea:
      "Aristotle, Plato's student, was more practical than his teacher. Virtue, he said, is a middle path between two extremes: courage lies between cowardice and recklessness. " +
      'Humans are political animals who flourish in communities. ' +
      'He studied the constitutions of over 150 cities and concluded that a large middle class makes a city stable.',
    asks: 'What balanced path helps people flourish?',
    work: 'Nicomachean Ethics and Politics',
    tags: ['Virtue', 'The golden mean', 'Community'],
    sprite: { dress: 'robe', coat: '#3a6070', hair: '#5a4a40', beard: true },
  },
  hanfei: {
    name: 'Han Fei',
    short: 'Han Fei',
    years: 'c. 280–233 BCE',
    place: 'China',
    title: 'The Enforcer of Law',
    color: '#9a9aae',
    idea:
      "Han Fei lived as China's warring states fought for survival. He believed people act from self-interest, so a ruler shouldn't count on their goodness. " +
      'Instead: clear laws, applied to everyone, backed by certain rewards and harsh punishments, the "two handles" of power. ' +
      'Times change, he said, so laws must change with them.',
    asks: 'Is the law clear, and is it enforced on everyone?',
    work: 'The Han Feizi',
    tags: ['Legalism', 'Rewards and punishments', 'Strong state'],
    sprite: { dress: 'robe', coat: '#2e3440', hair: '#1e1a1d', beard: false },
  },
  mencius: {
    name: 'Mencius',
    short: 'Mencius',
    years: 'c. 372–289 BCE',
    place: 'China',
    title: 'The Voice of the People',
    color: '#e0aa5a',
    idea:
      "Mencius carried on Confucius's teaching and argued that human nature is good: anyone who sees a child about to fall into a well feels alarm. " +
      'Government should nurture that goodness, starting by making sure people have enough to live on. ' +
      '"The people are the most important," he said, "and the ruler the least."',
    asks: 'Are the people cared for?',
    work: 'The Mencius',
    tags: ['Human goodness', 'Benevolent rule', 'People first'],
    sprite: { dress: 'robe', coat: '#7a5a2a', hair: '#8f887f', beard: true },
  },
  locke: {
    name: 'John Locke',
    short: 'Locke',
    years: '1632–1704',
    place: 'England',
    title: 'The Philosopher of Rights',
    color: '#a8c070',
    idea:
      'Locke argued that everyone is born with natural rights to life, liberty and property, and that governments exist only to protect them, with the consent of the governed. ' +
      'You come to own things by mixing your labor with them. ' +
      'A government that breaks its trust, he said, can rightly be replaced.',
    asks: "Does this respect people's rights and consent?",
    work: 'Second Treatise of Government (1689)',
    tags: ['Natural rights', 'Consent', 'Property'],
    sprite: { dress: 'coat', coat: '#3a3a30', hair: '#8a7258', beard: false },
  },
  bentham: {
    name: 'Jeremy Bentham',
    short: 'Bentham',
    years: '1748–1832',
    place: 'England',
    title: 'The Happiness Calculator',
    color: '#e0c050',
    idea:
      'Bentham founded utilitarianism: the right choice is whatever produces "the greatest happiness of the greatest number." ' +
      'He wanted every law judged by its results, measured as carefully as possible, and called natural rights "nonsense upon stilts." ' +
      'He campaigned to reform prisons, the courts and the treatment of animals.',
    asks: 'What will produce the most happiness?',
    work: 'An Introduction to the Principles of Morals and Legislation (1789)',
    tags: ['Utilitarianism', 'Measure results', 'Reform'],
    sprite: { dress: 'coat', coat: '#5a4a30', hair: '#e4e0d8', beard: false },
  },
  burke: {
    name: 'Edmund Burke',
    short: 'Burke',
    years: '1729–1797',
    place: 'Ireland and Britain',
    title: 'The Guardian of Tradition',
    color: '#8f7fc0',
    idea:
      'Burke was an Irish-born statesman who watched the French Revolution with alarm. Society, he wrote, is a partnership between the living, the dead and those yet to be born. ' +
      'Institutions that have lasted for generations hold wisdom no single generation can see. ' +
      'So change should be gradual, repairing what exists rather than tearing it down.',
    asks: 'What will we lose if we tear this down?',
    work: 'Reflections on the Revolution in France (1790)',
    tags: ['Tradition', 'Gradual reform', 'Prudence'],
    sprite: { dress: 'coat', coat: '#4a3a5a', hair: '#cfcac0', beard: false },
  },
  wollstonecraft: {
    name: 'Mary Wollstonecraft',
    short: 'Wollstonecraft',
    years: '1759–1797',
    place: 'England',
    title: 'The Champion of Reason',
    color: '#e890a8',
    idea:
      'Wollstonecraft argued that women only seem inferior because they are denied an education. Everyone has the power of reason and deserves the chance to develop it. ' +
      'She called for schools where girls and boys learn together, and attacked privilege handed down by birth. ' +
      'Independence, she wrote, is "the grand blessing of life."',
    asks: 'Does this let people think for themselves and stand on their own?',
    work: 'A Vindication of the Rights of Woman (1792)',
    tags: ['Equality', 'Education', 'Independence'],
    sprite: { dress: 'coat', coat: '#6a3a4a', hair: '#6a4a38', beard: false },
  },
  thoreau: {
    name: 'Henry David Thoreau',
    short: 'Thoreau',
    years: '1817–1862',
    place: 'United States',
    title: 'The Voice of Conscience',
    color: '#7ab070',
    idea:
      'Thoreau lived for two years in a cabin he built by Walden Pond, to find out how little a person really needs. ' +
      'He went to jail rather than pay a tax that supported slavery and war, and argued that your conscience outranks the law. ' +
      'He embraced the motto "That government is best which governs least."',
    asks: 'What does my own conscience say?',
    work: 'Civil Disobedience (1849) and Walden (1854)',
    tags: ['Conscience', 'Simple living', 'Self-reliance'],
    sprite: { dress: 'coat', coat: '#3e4a34', hair: '#5a4030', beard: true },
  },
  socrates: {
    name: 'Socrates',
    short: 'Socrates',
    years: 'c. 470–399 BCE',
    place: 'Athens',
    title: 'The Questioner',
    color: '#d0b890',
    idea:
      'Socrates wrote nothing down. He spent his life questioning people in the streets of Athens, showing that those who claimed to know often did not. ' +
      '"The unexamined life is not worth living," he said. Sentenced to death, he refused to escape: ' +
      'a citizen, he argued, must either persuade the city to change its laws or obey them. We know him mostly through Plato.',
    asks: 'Do we really know what we think we know?',
    work: "Plato's Apology and Crito",
    tags: ['Questioning', 'Self-knowledge', 'Duty to the city'],
    sprite: { dress: 'robe', coat: '#7a6a50', hair: '#b0aaa0', beard: true },
  },
  arendt: {
    name: 'Hannah Arendt',
    short: 'Arendt',
    years: '1906–1975',
    place: 'Germany and the United States',
    title: 'The Watcher of Power',
    color: '#6a9ad0',
    idea:
      'Arendt fled Nazi Germany and spent her life asking how ordinary people come to take part in terrible things. ' +
      'Reporting on the trial of the Nazi official Adolf Eichmann, she described "the banality of evil": great harm done by people who stop thinking and simply follow orders. ' +
      'Freedom, she argued, lives in citizens acting together in public.',
    asks: 'Are people thinking for themselves, and acting together?',
    work: 'Eichmann in Jerusalem (1963)',
    tags: ['Responsibility', 'Public life', 'Truth'],
    sprite: { dress: 'coat', coat: '#2e3a4a', hair: '#3a3036', beard: false },
  },
  rousseau: {
    name: 'Jean-Jacques Rousseau',
    short: 'Rousseau',
    years: '1712–1778',
    place: 'Geneva and France',
    title: 'The Philosopher of the General Will',
    color: '#a8c888',
    idea:
      'Rousseau opened his most famous book with the line "Man is born free, and everywhere he is in chains." ' +
      'He believed society and its luxuries had corrupted our natural goodness. ' +
      'A just state, he said, is one where citizens make the laws together, guided by the "general will": the common good, not private interests.',
    asks: 'Does this serve the common good and keep us free?',
    work: 'The Social Contract (1762)',
    tags: ['General will', 'Natural goodness', 'Self-rule'],
    sprite: { dress: 'coat', coat: '#5a4a3a', hair: '#e0dcd2', beard: false },
  },
  kautilya: {
    name: 'Kautilya',
    short: 'Kautilya',
    years: 'c. 4th century BCE',
    place: 'India',
    title: 'The Royal Strategist',
    color: '#e8a050',
    idea:
      "Kautilya, also known as Chanakya, is said to have advised Chandragupta Maurya, founder of India's first great empire. " +
      'His Arthashastra is a hard-headed manual of statecraft: a full treasury, a network of spies, careful alliances and state control of key industries. ' +
      'Yet it also teaches that "in the happiness of his subjects lies the happiness of the king."',
    asks: 'Does this make the state secure and prosperous?',
    work: 'Arthashastra',
    tags: ['Statecraft', 'Strategy', 'Strong treasury'],
    sprite: { dress: 'robe', coat: '#b06a2a', hair: '#1e1a1d', beard: false },
  },
  smith: {
    name: 'Adam Smith',
    short: 'Smith',
    years: '1723–1790',
    place: 'Scotland',
    title: 'The Philosopher of Markets',
    color: '#60b8a8',
    idea:
      'Smith showed how ordinary trade, with each person earning their own living, can make a whole nation rich, as if guided by an "invisible hand." ' +
      'He argued for free trade and against monopolies, and warned that business people often conspire against the public. ' +
      'He was a moral philosopher first, and wrote a whole book about our sympathy for others.',
    asks: 'Does this let people trade and work freely and fairly?',
    work: 'The Wealth of Nations (1776)',
    tags: ['Free markets', 'Division of labor', 'Sympathy'],
    sprite: { dress: 'coat', coat: '#2e4a48', hair: '#e8e4dc', beard: false },
  },  /*
    Days 8–14 bring in political and social leaders. Their rulings rest on their own
    speeches, letters and acts, cited like the philosophers' texts.
  */
  lincoln: {
    name: 'Abraham Lincoln',
    short: 'Lincoln',
    years: '1809–1865',
    place: 'United States',
    title: 'The Preserver of the Union',
    color: '#b08a60',
    idea:
      'Lincoln grew up poor on the frontier, taught himself law, and became president just as the country split apart over slavery. ' +
      'He led the Union through the Civil War, issued the Emancipation Proclamation and pushed the amendment that abolished slavery. ' +
      'A careful politician, he believed in the rule of law and in giving every working person a fair chance to rise.',
    asks: 'Will this hold the nation together?',
    work: 'Speeches and letters, incl. the Second Inaugural (1865)',
    tags: ['Union', 'Rule of law', 'A fair chance'],
    sprite: { dress: 'coat', coat: '#1e1c22', hair: '#2a2220', beard: true },
  },
  churchill: {
    name: 'Winston Churchill',
    short: 'Churchill',
    years: '1874–1965',
    place: 'Britain',
    title: 'The War Leader',
    color: '#7a8aa8',
    idea:
      'Churchill became prime minister in 1940, as Nazi Germany overran Europe, and refused to make peace with Hitler when Britain stood almost alone. ' +
      'His speeches rallied the nation through the war. Earlier, as a young minister, he helped create unemployment insurance and minimum wages. ' +
      'He was also a fierce defender of the British Empire, and his record in India is still bitterly debated.',
    asks: 'What does it take to stand firm?',
    work: 'War speeches (1940–45)',
    tags: ['Resolve', 'Democracy', 'Empire'],
    sprite: { dress: 'coat', coat: '#2a3040', hair: '#c8b8a0', beard: false },
  },
  gandhi: {
    name: 'Mohandas K. Gandhi',
    short: 'Gandhi',
    years: '1869–1948',
    place: 'India',
    title: 'The Soul Force',
    color: '#e8d8a8',
    idea:
      'Gandhi led India\'s movement for independence from British rule without taking up arms. He called his method satyagraha, "truth-force": ' +
      'refusing to obey injustice, openly and nonviolently, and accepting the punishment. ' +
      'He spun his own cloth, urged Indians to revive village crafts, and dreamed of a country of self-governing villages.',
    asks: 'Can this be done without violence, and does it make people self-reliant?',
    work: 'Hind Swaraj (1909) and his journals Young India and Harijan',
    tags: ['Nonviolence', 'Self-rule', 'Village life'],
    sprite: { dress: 'robe', coat: '#e8e2d4', hair: '#d8d4cc', beard: false, skin: '#a8724c' },
  },
  washington: {
    name: 'George Washington',
    short: 'Washington',
    years: '1732–1799',
    place: 'United States',
    title: 'The First President',
    color: '#5a7ab8',
    idea:
      'Washington commanded the American army in the war for independence, then did what few victorious generals ever do: he went home. ' +
      'As the first president he set the habits of the new government, and he stepped down after two terms. ' +
      'His Farewell Address warned against bitter party rivalry and entangling foreign ties. He was also a lifelong slaveholder, freeing those he enslaved only in his will.',
    asks: 'Will this keep the republic united and steady?',
    work: 'Farewell Address (1796)',
    tags: ['Unity', 'Restraint', 'Duty'],
    sprite: { dress: 'coat', coat: '#2a3a6a', hair: '#e8e4dc', beard: false },
  },
  jefferson: {
    name: 'Thomas Jefferson',
    short: 'Jefferson',
    years: '1743–1826',
    place: 'United States',
    title: 'The Voice of Independence',
    color: '#c89060',
    idea:
      'Jefferson wrote the Declaration of Independence: "all men are created equal," with rights to "life, liberty and the pursuit of happiness." ' +
      'He trusted ordinary farmers more than bankers or city crowds, distrusted strong central government, and founded the University of Virginia. ' +
      'Yet he enslaved more than 600 people during his life, a contradiction historians have never stopped weighing.',
    asks: 'Does this keep power close to the people?',
    work: 'Declaration of Independence (1776) and his letters',
    tags: ['Liberty', 'Small government', 'Farmers'],
    sprite: { dress: 'coat', coat: '#5a4030', hair: '#c88060', beard: false },
  },
  mandela: {
    name: 'Nelson Mandela',
    short: 'Mandela',
    years: '1918–2013',
    place: 'South Africa',
    title: 'The Reconciler',
    color: '#d8a040',
    idea:
      'Mandela fought apartheid, South Africa\'s system of white minority rule. When peaceful protest was banned and protesters were shot, he helped found an armed wing that sabotaged government sites. ' +
      'He spent 27 years in prison, then walked out and negotiated an end to apartheid instead of seeking revenge. ' +
      'Elected the first president of a democratic South Africa in 1994, he served one term and stepped down.',
    asks: 'Will this bring a divided people together?',
    work: 'Long Walk to Freedom (1994) and his Rivonia Trial statement (1964)',
    tags: ['Reconciliation', 'Freedom', 'Equality'],
    sprite: { dress: 'coat', coat: '#3a3a3e', hair: '#d8d4cc', beard: false, skin: '#6a4430' },
  },
  king: {
    name: 'Martin Luther King Jr.',
    short: 'King',
    years: '1929–1968',
    place: 'United States',
    title: 'The Dreamer',
    color: '#8a70c8',
    idea:
      'King was a Baptist minister who led the American civil rights movement with marches, boycotts and sit-ins, inspired by Gandhi\'s nonviolence. ' +
      'Jailed in Birmingham, he wrote that people have a moral duty to disobey unjust laws, openly and peacefully. ' +
      'In his last years he turned to poverty and the Vietnam War. He was assassinated in 1968, at 39.',
    asks: 'Is this just, and does it build a community where everyone belongs?',
    work: 'Letter from Birmingham Jail (1963)',
    tags: ['Nonviolence', 'Justice', 'Beloved community'],
    sprite: { dress: 'coat', coat: '#24242a', hair: '#1e1a1d', beard: false, skin: '#7a4e34' },
  },
  douglass: {
    name: 'Frederick Douglass',
    short: 'Douglass',
    years: 'c. 1818–1895',
    place: 'United States',
    title: 'The Self-Made Man',
    color: '#c0785a',
    idea:
      'Douglass was born enslaved in Maryland, secretly taught himself to read, and escaped to freedom at about 20. ' +
      'He became the most powerful speaker of the movement to abolish slavery, and backed women\'s right to vote. ' +
      '"If there is no struggle there is no progress," he said. "Power concedes nothing without a demand."',
    asks: 'Does this give people a fair chance to stand on their own?',
    work: 'Narrative of the Life of Frederick Douglass (1845)',
    tags: ['Freedom', 'Equal rights', 'Self-reliance'],
    sprite: { dress: 'coat', coat: '#2e2a2a', hair: '#e0dcd4', beard: true, skin: '#8a5a3c' },
  },
  marcus: {
    name: 'Marcus Aurelius',
    short: 'Marcus',
    years: '121–180',
    place: 'Rome',
    title: 'The Philosopher-Emperor',
    color: '#b080b8',
    idea:
      'Marcus Aurelius ruled the Roman Empire through plague and almost constant war, yet he thought of himself as a Stoic philosopher first. ' +
      'In a private notebook, now called the Meditations, he reminded himself to stay calm, do his duty, and treat even his enemies as fellow human beings. ' +
      '"What is not good for the hive," he wrote, "is not good for the bee."',
    asks: 'What would a just and self-controlled person do here?',
    work: 'Meditations',
    tags: ['Stoicism', 'Duty', 'Self-control'],
    sprite: { dress: 'robe', coat: '#6a2a4a', hair: '#8a7058', beard: true },
  },
  kennedy: {
    name: 'John F. Kennedy',
    short: 'Kennedy',
    years: '1917–1963',
    place: 'United States',
    title: 'The New Frontiersman',
    color: '#6a9ad8',
    idea:
      'Kennedy was a Navy hero of the Second World War and, at 43, the youngest person ever elected president. "Ask not what your country can do for you," he said at his inauguration, "ask what you can do for your country." ' +
      'He steered the world through the Cuban Missile Crisis, started the race to the Moon and founded the Peace Corps. ' +
      'His presidency also saw the failed Bay of Pigs invasion of Cuba, and it ended when he was assassinated in Dallas in 1963.',
    asks: 'Does this call on us to rise to the challenge?',
    work: 'Inaugural Address (1961) and his speeches',
    tags: ['New Frontier', 'Cold War', 'Public service'],
    sprite: { dress: 'coat', coat: '#3a4258', hair: '#7a5034', beard: false },
  },
  trump: {
    name: 'Donald J. Trump',
    short: 'Trump',
    years: 'born 1946',
    place: 'United States',
    title: 'The Dealmaker',
    color: '#e0a848',
    idea:
      'Trump made his name as a New York property developer and television host, then won the presidency in 2016 with no experience in government or the military. ' +
      'His motto is "America First": tariffs to protect American industry, tougher bargains with allies and rivals alike, and face-to-face talks with enemies. ' +
      'He was impeached twice and acquitted both times, refused to accept his 2020 defeat, and was convicted of falsifying business records in 2024, months before winning a second term.',
    asks: 'Is this a good deal for my country?',
    work: 'The Art of the Deal (1987) and his speeches',
    tags: ['America First', 'Deals', 'Strength'],
    sprite: { dress: 'coat', coat: '#1e2a48', hair: '#e8c070', beard: false },
  },
  kim: {
    name: 'Kim Jong Un',
    short: 'Kim',
    years: 'born c. 1984',
    place: 'North Korea',
    title: 'The Supreme Leader',
    color: '#c05050',
    idea:
      'Kim Jong Un took power in North Korea in 2011, the third of his family to rule the country. ' +
      'He built nuclear weapons and missiles that can reach across the Pacific, calling them the only guarantee of his state\'s survival, and met President Trump three times. ' +
      'His government allows no opposition and no free press. A UN inquiry found its abuses of its own people amount to crimes against humanity, and in 2013 he had his own uncle executed.',
    asks: 'Does this keep the state safe and independent?',
    work: 'His speeches and New Year addresses',
    tags: ['Nuclear deterrent', 'Self-reliance', 'Dynasty'],
    sprite: { dress: 'coat', coat: '#2a2e2e', hair: '#1a161a', beard: false },
  },
  obama: {
    name: 'Barack Obama',
    short: 'Obama',
    years: 'born 1961',
    place: 'United States',
    title: 'The Pragmatist',
    color: '#7aa0e0',
    idea:
      'Obama, the son of a Kenyan father and a Kansan mother, taught constitutional law before becoming the first Black president of the United States in 2009, in the depths of a financial crisis. ' +
      'He governed as a pragmatist: rescuing banks and carmakers, expanding health insurance, ending the war in Iraq, ordering the raid that killed Osama bin Laden, and reopening relations with Cuba. He won the Nobel Peace Prize in his first year. ' +
      'Critics on the left faulted his heavy use of drone strikes and surveillance; critics on the right, the growth of government. Much of his program passed with little or no support from the other party.',
    asks: 'What works, and can we actually get it done?',
    work: 'Dreams from My Father (1995) and his speeches',
    tags: ['Pragmatism', 'Reform', 'Diplomacy'],
    sprite: { dress: 'coat', coat: '#2a3040', hair: '#2a2426', beard: false, skin: '#a87a58' },
  },
  eisenhower: {
    name: 'Dwight D. Eisenhower',
    short: 'Eisenhower',
    years: '1890–1969',
    place: 'United States',
    title: 'The General',
    color: '#a8b878',
    idea:
      'Eisenhower commanded the Allied invasion of Europe on D-Day, then served two terms as president from 1953. ' +
      'He ended the fighting in Korea, built the interstate highways, sent troops to enforce school desegregation in Little Rock, and in his farewell address warned against a "military-industrial complex." ' +
      'He also approved CIA coups in Iran and Guatemala, and his government lied about the U-2 spy plane the Soviets shot down in 1960 until it was caught out.',
    asks: 'Is this sound, steady and affordable?',
    work: 'His speeches, including the Farewell Address (1961)',
    tags: ['Prudence', 'Strength', 'Balance'],
    sprite: { dress: 'coat', coat: '#4a4a3a', hair: '#d8c8a8', beard: false },
  },
  diogenes: {
    name: 'Diogenes of Sinope',
    short: 'Diogenes',
    years: 'c. 412–323 BC',
    place: 'Athens and Corinth',
    title: 'The Cynic',
    color: '#c8a878',
    idea:
      'Diogenes was exiled from his home city, possibly for defacing its coins, and came to Athens to live like a dog: he slept in a large clay jar, begged for his food and did in public what others did in private. ' +
      'He taught that happiness comes from needing almost nothing and ignoring custom, and he mocked Plato, rich men and kings alike. Asked where he came from, he said, "I am a citizen of the world." ' +
      'His shamelessness was deliberate, but many found him simply rude, and he left no writings of his own: we know him only through anecdotes collected centuries later.',
    asks: 'What does nature actually require?',
    work: 'Anecdotes in Diogenes Laërtius, Lives of the Eminent Philosophers, Book VI',
    tags: ['Cynicism', 'Self-sufficiency', 'Free speech'],
    sprite: { dress: 'robe', coat: '#8a7a5a', hair: '#9a9490', beard: true },
  },
  alexander: {
    name: 'Alexander the Great',
    short: 'Alexander',
    years: '356–323 BC',
    place: 'Macedon',
    title: 'The Conqueror',
    color: '#e8b850',
    idea:
      'Tutored as a boy by Aristotle, Alexander became king of Macedon at 20 and in eleven years conquered an empire from Greece to India without losing a battle. ' +
      'He founded cities, married a Bactrian noblewoman and had his officers marry Persian women, hoping to blend his Greek and Persian subjects into one ruling people. ' +
      'He could also be ruthless: he razed the city of Thebes, killed his friend Cleitus in a drunken quarrel, and died at 32, leaving an empire his generals tore apart.',
    asks: 'What would make this glorious?',
    work: 'His deeds, recorded by Arrian and Plutarch',
    tags: ['Glory', 'Empire', 'Blending peoples'],
    sprite: { dress: 'robe', coat: '#8a2a3a', hair: '#c89a50', beard: false },
  },
  epicurus: {
    name: 'Epicurus',
    short: 'Epicurus',
    years: '341–270 BC',
    place: 'Athens',
    title: 'The Gardener',
    color: '#9ac888',
    idea:
      'Epicurus taught in a garden outside Athens, open to women and slaves as well as citizens. ' +
      'He held that the goal of life is pleasure, but by pleasure he meant freedom from pain and fear: simple food, good friends and a calm mind, not luxury. Death is nothing to us, he argued, since when it comes we are no longer there. ' +
      'Critics charged that his advice to "live unnoticed" and stay out of politics leaves public life to the worst, and his name came to stand for the very indulgence he warned against.',
    asks: 'Will this bring a calm and painless life?',
    work: 'Letter to Menoeceus and the Principal Doctrines',
    tags: ['Pleasure', 'Friendship', 'Calm'],
    sprite: { dress: 'robe', coat: '#c8bca0', hair: '#5a4a3a', beard: true },
  },
  putin: {
    name: 'Vladimir Putin',
    short: 'Putin',
    years: 'born 1952',
    place: 'Russia',
    title: 'The Strongman',
    color: '#a0b0d0',
    idea:
      'Putin was a KGB officer in East Germany when the Berlin Wall fell. He became Russia\'s president in 2000 and has led it ever since, as president or prime minister, restoring order and state power after the chaos of the 1990s. ' +
      'He calls the collapse of the Soviet Union a great catastrophe and casts Russia as a great power resisting Western dominance. ' +
      'His critics have been jailed, exiled or killed, elections under him are not free, and in 2022 he launched a full-scale invasion of Ukraine. The International Criminal Court has issued a warrant for his arrest.',
    asks: 'Does this make the state strong and respected?',
    work: 'His speeches, including Munich (2007), and essays',
    tags: ['Strong state', 'Great power', 'Sovereignty'],
    sprite: { dress: 'coat', coat: '#262a34', hair: '#b8a890', beard: false },
  },
  gorbachev: {
    name: 'Mikhail Gorbachev',
    short: 'Gorbachev',
    years: '1931–2022',
    place: 'Soviet Union',
    title: 'The Reformer',
    color: '#e0907a',
    idea:
      'Gorbachev, the son of peasants, became the Soviet leader in 1985 and tried to save its failing system by opening it up: glasnost (openness) and perestroika (rebuilding). ' +
      'He signed the first treaty to destroy a whole class of nuclear weapons, and when Eastern Europe rose up in 1989 he refused to send in the tanks. He won the Nobel Peace Prize in 1990. ' +
      'At home his reforms brought shortages and chaos, Soviet troops still killed protesters in Tbilisi, Baku and Vilnius, and the union he meant to save fell apart in 1991. Many Russians blame him for it.',
    asks: 'Can we solve this by talking openly?',
    work: 'Perestroika (1987) and his speeches',
    tags: ['Openness', 'Reform', 'Peace'],
    sprite: { dress: 'coat', coat: '#3a3e48', hair: '#e0c8b0', beard: false },
  },
  kissinger: {
    name: 'Henry Kissinger',
    short: 'Kissinger',
    years: '1923–2023',
    place: 'United States',
    title: 'The Diplomat',
    color: '#b8a888',
    idea:
      'Kissinger fled Nazi Germany as a boy, became a Harvard professor, and served as national security adviser and secretary of state under Presidents Nixon and Ford. ' +
      'He believed peace comes from a balance of power, not moral crusades, and practiced it: a secret trip that opened relations with China, arms deals with the Soviets, and shuttle diplomacy after the 1973 Arab–Israeli war. He shared the 1973 Nobel Peace Prize. ' +
      'Critics hold him responsible for the secret bombing of Cambodia, support for the coup in Chile, and backing Pakistan during its mass killings in Bangladesh.',
    asks: 'Does this keep the balance of power stable?',
    work: 'Diplomacy (1994) and World Order (2014)',
    tags: ['Balance of power', 'Realism', 'Diplomacy'],
    sprite: { dress: 'coat', coat: '#2e323c', hair: '#6a645e', beard: false },
  },
  napoleon: {
    name: 'Napoleon Bonaparte',
    short: 'Napoleon',
    years: '1769–1821',
    place: 'France',
    title: 'The Emperor',
    color: '#8a9ae8',
    idea:
      'A Corsican artillery officer, Napoleon rose through the French Revolution, seized power in a coup in 1799 and crowned himself emperor in 1804. ' +
      'He kept some of the Revolution\'s gains, like equality before the law and careers open to talent, writing them into a civil code still used across much of the world, and conquered most of Europe. ' +
      'He also restored slavery in the French colonies, censored the press, made wives legally subject to their husbands, and his wars killed millions before his defeat at Waterloo and exile.',
    asks: 'Will this work, and will it make the nation great?',
    work: 'The Napoleonic Code (1804) and his letters',
    tags: ['Order', 'Merit', 'Glory'],
    sprite: { dress: 'coat', coat: '#2a3470', hair: '#3a2a22', beard: false },
  },
  franklin: {
    name: 'Benjamin Franklin',
    short: 'Franklin',
    years: '1706–1790',
    place: 'American colonies',
    title: 'The Tinkerer',
    color: '#d8a878',
    idea:
      'Franklin left school at ten, ran away from his apprenticeship, and became a printer, scientist, inventor, diplomat and the most famous American of his age. ' +
      'He showed that lightning is electricity, invented the lightning rod and bifocals, founded a library, a fire company and a college, and helped write both the Declaration of Independence and the Constitution. ' +
      'He owned enslaved people for decades before becoming an abolitionist late in life, and was a distant husband and father, spending years in Europe while his wife ran things at home.',
    asks: 'What is useful, and what does it cost?',
    work: 'Poor Richard\'s Almanack (1732–58) and his Autobiography',
    tags: ['Usefulness', 'Thrift', 'Self-improvement'],
    sprite: { dress: 'coat', coat: '#6a4a3a', hair: '#d8d0c4', beard: false },
  },
  nietzsche: {
    name: 'Friedrich Nietzsche',
    short: 'Nietzsche',
    years: '1844–1900',
    place: 'Germany and Switzerland',
    title: 'The Hammer',
    color: '#c890c0',
    idea:
      'Nietzsche became a professor of classics at 24, then left the university, often ill and half-blind, to write as a wanderer in Swiss and Italian boarding houses. ' +
      'He announced that "God is dead": with faith fading, Europe\'s morality of humility and pity had lost its foundation, and new values had to be created. He prized strength, creativity and excellence, and scorned the herd. ' +
      'He mocked German nationalism and antisemitism, yet wrote harshly of the weak and sick, and after he collapsed into madness at 44 his sister twisted his work to serve the Nazis.',
    asks: 'Does this make people greater, or smaller?',
    work: 'Thus Spoke Zarathustra (1883–85) and Beyond Good and Evil (1886)',
    tags: ['New values', 'Greatness', 'Against pity'],
    sprite: { dress: 'coat', coat: '#2e2a2e', hair: '#5a4030', beard: false },
  },
  marx: {
    name: 'Karl Marx',
    short: 'Marx',
    years: '1818–1883',
    place: 'Germany and England',
    title: 'The Revolutionary',
    color: '#e07070',
    idea:
      'Marx was a German journalist expelled from three countries who spent most of his life in London, writing in the British Museum while his family lived in poverty. ' +
      'He argued that history is a story of class struggle, and that capitalism, for all the wealth it creates, exploits workers and will be overthrown, giving way to a society where the means of production are owned in common. ' +
      'His ideas inspired workers\' movements worldwide, but also regimes in his name that killed millions, and the revolutions he predicted in the richest countries never came.',
    asks: 'Who owns, who works, and who benefits?',
    work: 'The Communist Manifesto (1848) and Capital (1867)',
    tags: ['Class struggle', 'Common ownership', 'Revolution'],
    sprite: { dress: 'coat', coat: '#2a2a2e', hair: '#5a5250', beard: true },
  },
  tolstoy: {
    name: 'Leo Tolstoy',
    short: 'Tolstoy',
    years: '1828–1910',
    place: 'Russia',
    title: 'The Pilgrim',
    color: '#a8c098',
    idea:
      'Tolstoy was a count and a war veteran who wrote War and Peace and Anna Karenina, then, around 50, fell into despair and rebuilt his life around the Sermon on the Mount. ' +
      'He preached nonviolence, gave up meat, alcohol and the copyrights to his later works, and dressed and worked like a peasant. His letters inspired the young Gandhi. ' +
      'The Orthodox Church excommunicated him, and his wife, left to run the estate and raise their many children, found his ideals easier to preach than to live with.',
    asks: 'What would love require here?',
    work: 'The Kingdom of God Is Within You (1894) and What Then Must We Do? (1886)',
    tags: ['Nonviolence', 'Simplicity', 'Conscience'],
    sprite: { dress: 'robe', coat: '#c8c0b0', hair: '#d8d4cc', beard: true },
  },
  thunberg: {
    name: 'Greta Thunberg',
    short: 'Thunberg',
    years: 'born 2003',
    place: 'Sweden',
    title: 'The Striker',
    color: '#78c0e0',
    idea:
      'At 15, Thunberg sat alone outside the Swedish parliament with a sign reading "School strike for climate." Within a year, millions of students in more than a hundred countries had joined her Fridays for Future strikes. ' +
      'She argues that leaders treat climate change as a distant problem when it is an emergency, and that rich countries, which caused most of the warming, must cut emissions fastest. She refuses to fly and has been detained at protests. ' +
      'Critics call her demands unrealistic and her tone alarmist, and her later activism on other causes has divided even some former supporters.',
    asks: 'Does this match what the science says we must do?',
    work: 'No One Is Too Small to Make a Difference (2019) and The Climate Book (2022)',
    tags: ['Climate', 'Activism', 'Urgency'],
    sprite: { dress: 'coat', coat: '#3a5a7a', hair: '#8a5a38', beard: false },
  },
  borlaug: {
    name: 'Norman Borlaug',
    short: 'Borlaug',
    years: '1914–2009',
    place: 'United States and Mexico',
    title: 'The Breeder',
    color: '#d8c060',
    idea:
      'Borlaug grew up on an Iowa farm during the Depression and spent decades in Mexican fields breeding short, sturdy, disease-resistant wheat. ' +
      'In the 1960s his seeds, with fertilizer and irrigation, sharply raised harvests in India and Pakistan just as famine loomed. This "Green Revolution" is credited with saving hundreds of millions of lives, and he won the Nobel Peace Prize in 1970. ' +
      'Critics note that the new farming relied on heavy use of chemicals and water, favored richer farmers, and damaged soils and rivers.',
    asks: 'Will this feed people?',
    work: 'Nobel lecture, "The Green Revolution, Peace, and Humanity" (1970)',
    tags: ['Hunger', 'Science', 'Farming'],
    sprite: { dress: 'coat', coat: '#6a7a8a', hair: '#9a9088', beard: false },
  },
  malthus: {
    name: 'Thomas Malthus',
    short: 'Malthus',
    years: '1766–1834',
    place: 'England',
    title: 'The Pessimist',
    color: '#a0a0c8',
    idea:
      'Malthus was an English clergyman and the first professor of political economy. In 1798 he argued that population, left unchecked, grows faster than the food supply, so that misery and famine keep the poor at the edge of hunger. ' +
      'He urged later marriage and smaller families, and opposed relief for the poor, arguing that it encouraged larger families without producing more food. ' +
      'Farming improved far faster than he predicted, and his ideas were later used to justify withholding aid, including during the Irish famine.',
    asks: 'Will this grow the food, or just the mouths?',
    work: 'An Essay on the Principle of Population (1798)',
    tags: ['Population', 'Scarcity', 'Restraint'],
    sprite: { dress: 'coat', coat: '#2a2a30', hair: '#c8b8a0', beard: false },
  },
  einstein: {
    name: 'Albert Einstein',
    short: 'Einstein',
    years: '1879–1955',
    place: 'Germany and United States',
    title: 'The Physicist',
    color: '#d0d0e0',
    idea:
      'Einstein was a clerk in a Swiss patent office when, in 1905, he published papers that changed physics, including special relativity and E=mc². He won the Nobel Prize in 1921. ' +
      'A Jew who left Nazi Germany, he spoke out all his life for pacifism, world government, socialism and civil rights. In 1939 he warned President Roosevelt that Germany might build an atomic bomb, a letter he later called the one great mistake of his life. ' +
      'He was often a neglectful husband and father, and he resisted the randomness of quantum theory for the rest of his career.',
    asks: 'What does imagination suggest?',
    work: 'His essays, collected in Ideas and Opinions (1954)',
    tags: ['Imagination', 'Peace', 'Free thought'],
    sprite: { dress: 'coat', coat: '#6a6458', hair: '#e8e4e0', beard: false },
  },
  curie: {
    name: 'Marie Curie',
    short: 'Curie',
    years: '1867–1934',
    place: 'Poland and France',
    title: 'The Pioneer',
    color: '#88d0b0',
    idea:
      'Marie Skłodowska grew up in Russian-ruled Poland, where women could not attend university, so she studied at a secret "flying university" and then moved to Paris. ' +
      'With her husband Pierre she discovered polonium and radium, and she became the first person to win two Nobel Prizes. In the First World War she built mobile X-ray units and drove them to the front herself. ' +
      'She badly underestimated the dangers of radiation, carrying radium in her pockets, and died of its effects; her discoveries also set off a craze for radium tonics and cosmetics.',
    asks: 'What does the evidence show?',
    work: 'Her lectures and her memoir Pierre Curie (1923)',
    tags: ['Science', 'Persistence', 'Service'],
    sprite: { dress: 'coat', coat: '#24222a', hair: '#8a7a6a', beard: false },
  },
  suntzu: {
    name: 'Sun Tzu',
    short: 'Sun Tzu',
    years: 'c. 544–496 BCE',
    place: 'China',
    title: 'The Tactician',
    color: '#b8a060',
    idea:
      'By tradition, Sun Tzu was a general who served the king of Wu while China\'s states fought each other for power. Historians aren\'t sure he existed, and his followers may have finished the book credited to him. ' +
      'The Art of War treats war as a matter of life and death for the state, to be studied coldly: know the enemy and know yourself, win by deception and timing, and, best of all, win without fighting. ' +
      'Generals, and later business leaders, still read it 2,500 years on.',
    asks: 'How do I win at the least cost?',
    work: 'The Art of War (c. 5th century BCE)',
    tags: ['Strategy', 'Deception', 'Know your enemy'],
    sprite: { dress: 'robe', coat: '#5a4a38', hair: '#1e1a1a', beard: true },
  },
  ashoka: {
    name: 'Ashoka',
    short: 'Ashoka',
    years: 'c. 304–232 BCE',
    place: 'India',
    title: 'The Repentant Emperor',
    color: '#e0c890',
    idea:
      'Ashoka ruled the Maurya Empire, which covered most of India. Early in his reign he conquered the kingdom of Kalinga in a war that killed 100,000 people. ' +
      'Horrified by what he had done, he turned to Buddhism and to what he called dhamma: honesty, kindness and respect for every faith. He had his laws, and his regret, carved on rocks and pillars across the empire, and he built wells, rest houses and hospitals for people and animals. ' +
      'But he kept his army, and he warned the peoples on his borders that he could still use it.',
    asks: 'Is this righteous, and does it serve the people?',
    work: 'His rock and pillar edicts',
    tags: ['Dhamma', 'Nonviolence', 'Welfare'],
    sprite: { dress: 'robe', coat: '#c89a48', hair: '#1e1a1a', beard: false, skin: '#a8724c' },
  },
  paine: {
    name: 'Thomas Paine',
    short: 'Paine',
    years: '1737–1809',
    place: 'England, America and France',
    title: 'The Pamphleteer',
    color: '#d07a50',
    idea:
      'Paine was the son of an English corset-maker and was sacked as a tax collector before he sailed to America in 1774. His pamphlet Common Sense (1776) sold in huge numbers and turned colonists toward independence. ' +
      'In Rights of Man he defended the French Revolution and argued that every government must rest on the consent of the living. He was elected to France\'s revolutionary assembly, then imprisoned during the Terror. ' +
      'He attacked organized religion in The Age of Reason, which cost him most of his friends; only a handful of people came to his funeral.',
    asks: 'Does this respect the rights of every person alive today?',
    work: 'Common Sense (1776) and Rights of Man (1791)',
    tags: ['Natural rights', 'Republic', 'Common people'],
    sprite: { dress: 'coat', coat: '#5a4030', hair: '#c8c4bc', beard: false },
  },
  robespierre: {
    name: 'Maximilien Robespierre',
    short: 'Robespierre',
    years: '1758–1794',
    place: 'France',
    title: 'The Incorruptible',
    color: '#7090c8',
    idea:
      'Robespierre was a lawyer from Arras who became the most famous leader of the French Revolution. Called "the Incorruptible" for his honesty, he spoke for the vote for poor men, against slavery in the colonies and, at first, against the death penalty. ' +
      'As France faced foreign and civil war, he became a leader of the Committee of Public Safety and defended the Terror, in which some 17,000 people were officially executed, many after sham trials. ' +
      'In 1794 his colleagues turned on him, and he was guillotined.',
    asks: 'Does this serve the people and protect the revolution?',
    work: 'His speeches to the Convention and the Jacobin Club',
    tags: ['Virtue', 'Popular sovereignty', 'Revolution'],
    sprite: { dress: 'coat', coat: '#3a5a8a', hair: '#e8e4dc', beard: false },
  },
  fdr: {
    name: 'Franklin D. Roosevelt',
    short: 'FDR',
    years: '1882–1945',
    place: 'United States',
    title: 'The New Dealer',
    color: '#88a8d0',
    idea:
      'Roosevelt was elected president in 1932, in the depths of the Great Depression, and went on to win four elections, more than any other American president. His New Deal brought in insurance for bank deposits, Social Security, huge public works programs and new rights for unions, and he led the country through most of the Second World War. ' +
      'Polio had left him unable to walk unaided, which he kept hidden from the public. ' +
      'He also ordered 120,000 Japanese Americans into camps, kept America\'s doors largely closed to Jewish refugees, and tried to pack the Supreme Court when it struck down his programs.',
    asks: 'Will this put people back to work and restore their confidence?',
    work: 'His speeches and fireside chats',
    tags: ['New Deal', 'Experimentation', 'Security'],
    sprite: { dress: 'coat', coat: '#3a4050', hair: '#b8b0a8', beard: false },
  },
  keynes: {
    name: 'John Maynard Keynes',
    short: 'Keynes',
    years: '1883–1946',
    place: 'England',
    title: 'The Economist',
    color: '#b89ad8',
    idea:
      'Keynes was a Cambridge economist who changed how governments fight slumps. In The General Theory (1936) he argued that an economy can get stuck with mass unemployment: when people stop spending, nobody\'s income comes back to them. The cure is for governments to borrow and spend in bad times. ' +
      'He mocked the idea that things always sort themselves out eventually: "In the long run we are all dead." He helped design the postwar world economy at Bretton Woods. ' +
      'Critics say his ideas gave governments an excuse to run up debts even in good times, and for years he was a leading member of Britain\'s Eugenics Society.',
    asks: 'Is there enough spending to put everyone to work?',
    work: 'The General Theory of Employment, Interest and Money (1936)',
    tags: ['Demand', 'Public works', 'Full employment'],
    sprite: { dress: 'coat', coat: '#3a3840', hair: '#4a3a30', beard: false },
  },
  hayek: {
    name: 'Friedrich Hayek',
    short: 'Hayek',
    years: '1899–1992',
    place: 'Austria and Britain',
    title: 'The Critic of Planning',
    color: '#90b890',
    idea:
      'Hayek grew up in Vienna, fought in the First World War, and spent much of his life arguing with Keynes. He believed that prices carry knowledge no planner could ever gather, and that free markets coordinate millions of people far better than governments can. ' +
      'The Road to Serfdom (1944), which warned that central planning leads to tyranny, became a bestseller; he won the Nobel Prize in 1974 and inspired Thatcher and Reagan. He also supported a guaranteed minimum income for everyone. ' +
      'Critics fault his advice in the Depression, which would have let it deepen, and his praise for General Pinochet\'s dictatorship in Chile.',
    asks: 'Who really has the knowledge to decide this?',
    work: 'The Road to Serfdom (1944)',
    tags: ['Free markets', 'Spontaneous order', 'Rule of law'],
    sprite: { dress: 'coat', coat: '#40444a', hair: '#d8d4cc', beard: false },
  },
  lky: {
    name: 'Lee Kuan Yew',
    short: 'Lee',
    years: '1923–2015',
    place: 'Singapore',
    title: 'The Nation Builder',
    color: '#d86868',
    idea:
      'Lee led Singapore from 1959 to 1990. When the tiny island was thrown out of Malaysia in 1965, few thought it could survive; by the time he stepped down it was one of the richest countries in Asia. ' +
      'He housed most citizens in public flats, made English the language of work, and was ruthless about corruption. ' +
      'He was just as ruthless with opponents: critics were sued into bankruptcy or detained without trial, and the press was kept on a tight leash.',
    asks: 'Will this make the country strong enough to survive?',
    work: 'From Third World to First (2000)',
    tags: ['Meritocracy', 'Discipline', 'Clean government'],
    sprite: { dress: 'coat', coat: '#e8e4dc', hair: '#2a2426', beard: false },
  },
  deng: {
    name: 'Deng Xiaoping',
    short: 'Deng',
    years: '1904–1997',
    place: 'China',
    title: 'The Survivor',
    color: '#a0b8a0',
    idea:
      'Deng joined the Communist revolution as a young man, was purged twice by Mao, and came back to lead China from 1978. ' +
      'He let farmers sell their own crops and opened China to foreign trade and investment, beginning the fastest escape from poverty in history. It doesn\'t matter whether a cat is black or white, he liked to say, as long as it catches mice. ' +
      'But he kept the Communist Party\'s monopoly on power, and in 1989 he backed the army\'s crushing of the Tiananmen Square protests, which killed hundreds and perhaps thousands of people.',
    asks: 'Will this make the country richer without shaking its stability?',
    work: 'Selected Works of Deng Xiaoping',
    tags: ['Reform and opening', 'Pragmatism', 'Stability'],
    sprite: { dress: 'coat', coat: '#4a4e4a', hair: '#1e1a1a', beard: false },
  },
  nehru: {
    name: 'Jawaharlal Nehru',
    short: 'Nehru',
    years: '1889–1964',
    place: 'India',
    title: 'The Visionary',
    color: '#f0b060',
    idea:
      'Nehru, a Cambridge-educated lawyer, joined Gandhi\'s independence movement and spent nearly nine years in British prisons. When India became independent in 1947 he became its first prime minister, and he served until his death. ' +
      'He built India as a secular democracy, launched state-led five-year plans, and founded its leading institutes of science and technology. ' +
      'Critics blame his planning and licensing for decades of slow growth, and his misjudgment of China for India\'s defeat in the 1962 border war.',
    asks: 'Does this keep a free and varied country united?',
    work: 'The Discovery of India (1946) and his speeches',
    tags: ['Democracy', 'Planning', 'Non-alignment'],
    sprite: { dress: 'coat', coat: '#d8ccb0', hair: '#f2efe6', beard: false, skin: '#c08a66' },
  },
  ford: {
    name: 'Henry Ford',
    short: 'Ford',
    years: '1863–1947',
    place: 'United States',
    title: 'The Industrialist',
    color: '#8890a8',
    idea:
      'Ford, a Michigan farm boy who loved machines, founded the Ford Motor Company in 1903. His Model T and moving assembly line made the car affordable for ordinary families and changed how the world makes things. He paid his workers twice the going rate, so that they could buy what they built. ' +
      'He also published a newspaper that spread vicious antisemitic lies, later praised by Hitler, had company inspectors pry into his workers\' private lives, and used violence to fight unions.',
    asks: 'Does this make things better and cheaper for everyone?',
    work: 'My Life and Work (1922)',
    tags: ['Mass production', 'High wages', 'Self-reliance'],
    sprite: { dress: 'coat', coat: '#3a3e48', hair: '#c8c0b8', beard: false },
  },
  carnegie: {
    name: 'Andrew Carnegie',
    short: 'Carnegie',
    years: '1835–1919',
    place: 'Scotland and United States',
    title: 'The Philanthropist',
    color: '#c8a080',
    idea:
      'Carnegie came to America from Scotland as a poor boy of 12 and went to work in a cotton mill. He built the biggest steel company in the world, sold it in 1901 for $480 million, and then gave away most of his fortune, paying for libraries, universities and peace foundations. ' +
      'He preached that the rich must spend their wealth for the public good. ' +
      'Yet for much of his career his steelworkers labored twelve hours a day, seven days a week, and the deadly Homestead strike of 1892 broke out at his plant.',
    asks: 'Does this help people help themselves?',
    work: '"Wealth," known as The Gospel of Wealth (1889)',
    tags: ['Philanthropy', 'Self-help', 'Competition'],
    sprite: { dress: 'coat', coat: '#2a2a30', hair: '#e8e4e0', beard: true },
  },
  troosevelt: {
    name: 'Theodore Roosevelt',
    short: 'T. Roosevelt',
    years: '1858–1919',
    place: 'United States',
    title: 'The Rough Rider',
    color: '#c09860',
    idea:
      'A sickly child who built himself up through boxing and ranching, Roosevelt led the "Rough Riders" in the Spanish-American War and became, at 42, the youngest president. ' +
      'He took on the giant corporations, protected about 230 million acres of land, built the Panama Canal and won the Nobel Peace Prize for ending a war between Russia and Japan. His rule in foreign affairs: "Speak softly and carry a big stick." ' +
      'He was also an eager imperialist who held racist views of nonwhite peoples, and he dishonorably discharged 167 Black soldiers after the Brownsville affair without a trial.',
    asks: 'Does this give everyone a square deal?',
    work: 'His speeches, including "The New Nationalism" (1910)',
    tags: ['Square Deal', 'Conservation', 'Big stick'],
    sprite: { dress: 'coat', coat: '#5a4a38', hair: '#6a5040', beard: false },
  },
  wilson: {
    name: 'Woodrow Wilson',
    short: 'Wilson',
    years: '1856–1924',
    place: 'United States',
    title: 'The Idealist',
    color: '#a8b8e0',
    idea:
      'Wilson was a professor and president of Princeton University before he became president in 1913. He created the Federal Reserve, led America into the First World War "to make the world safe for democracy," and proposed the League of Nations, for which he won the Nobel Peace Prize, though the Senate refused to join it. ' +
      'He also segregated much of the federal government, screened the pro-Klan film The Birth of a Nation at the White House, and jailed critics of the war.',
    asks: 'Is this right, and will it make the world safer for democracy?',
    work: 'The New Freedom (1913) and his Fourteen Points (1918)',
    tags: ['Idealism', 'Competition', 'Self-determination'],
    sprite: { dress: 'coat', coat: '#2a2a34', hair: '#b8b0a8', beard: false },
  },
  debs: {
    name: 'Eugene V. Debs',
    short: 'Debs',
    years: '1855–1926',
    place: 'United States',
    title: 'The Union Man',
    color: '#e06850',
    idea:
      'Debs left school at 14 to work on the railroads in Terre Haute, Indiana, and rose to lead a national railway union. Jailed for his part in the great Pullman strike of 1894, he read his way to socialism in his cell. ' +
      'He ran for president five times as a Socialist, and was admired even by opponents for his kindness. He was jailed again for speaking against the First World War. ' +
      'Critics thought his faith in a coming socialist commonwealth naive, and he had little to say about how industries owned by the public would actually be run.',
    asks: 'Who does the work, and who gets the wealth?',
    work: 'His speeches, including the Canton speech (1918)',
    tags: ['Socialism', 'Labor', 'Antiwar'],
    sprite: { dress: 'coat', coat: '#3a3a40', hair: '#c8b8a0', beard: false },
  },
  truman: {
    name: 'Harry S. Truman',
    short: 'Truman',
    years: '1884–1972',
    place: 'United States',
    title: 'The Plain Speaker',
    color: '#98b0c8',
    idea:
      'Truman, a Missouri farmer whose clothing shop went bust, fought in the First World War and became president when Roosevelt died in April 1945. ' +
      'Within months he ordered the atomic bombs dropped on Hiroshima and Nagasaki, which killed well over 100,000 people, most of them civilians. He launched the Marshall Plan and NATO, desegregated the armed forces, and fired the country\'s most famous general for defying him. A sign on his desk read "The buck stops here." ' +
      'He left office deeply unpopular, and his loyalty checks on government workers helped feed the anti-communist witch hunts.',
    asks: 'Can I stand behind this decision?',
    work: 'His speeches and Memoirs (1955–56)',
    tags: ['Containment', 'Responsibility', 'Plain speaking'],
    sprite: { dress: 'coat', coat: '#3a4048', hair: '#a8a098', beard: false },
  },
  macarthur: {
    name: 'Douglas MacArthur',
    short: 'MacArthur',
    years: '1880–1964',
    place: 'United States',
    title: 'The Old Soldier',
    color: '#c8b070',
    idea:
      'MacArthur graduated first in his class at West Point and became one of the most decorated American soldiers. He led the war against Japan in the Pacific, then governed occupied Japan, giving it a democratic constitution, votes for women and land reform. ' +
      'In Korea his landing at Inchon turned the war, but he ignored warnings that China would join in. When he publicly challenged President Truman\'s policy, Truman fired him. ' +
      'In 1932 he had used tanks and tear gas to drive protesting veterans and their families out of Washington, going further than the president had ordered.',
    asks: 'What will it take to win?',
    work: 'His speeches and Reminiscences (1964)',
    tags: ['Victory', 'Duty', 'Honor'],
    sprite: { dress: 'coat', coat: '#8a7a58', hair: '#2a2426', beard: false },
  },
  gill: {
    name: 'Brandon Gill',
    short: 'Gill',
    years: 'born 1994',
    place: 'Texas, United States',
    title: 'The Young Gun',
    color: '#e07068',
    idea:
      'Gill was raised on a ranch in Texas and ran the conservative Dartmouth Review in college. He worked as an investment banker in New York, then founded a pro-Trump news site, the D.C. Enquirer. He is married to the daughter of the filmmaker Dinesh D\'Souza. ' +
      'Elected to Congress in 2024 with Trump\'s endorsement, he became the youngest Republican in the House. He joined the Freedom Caucus, filed a bill to put Trump\'s face on the $100 bill, and led a push to impeach a federal judge who ruled against the president, which drew a rare rebuke from Chief Justice John Roberts. ' +
      'He has called for an end to Muslim immigration and told Zohran Mamdani, then running for mayor of New York, to "go back to the Third World." Many condemned the remarks as bigoted.',
    asks: 'Does this put America first?',
    work: 'His votes, bills and posts (2025– )',
    tags: ['America First', 'Secure border', 'Loyalty'],
    sprite: { dress: 'coat', coat: '#1c2132', hair: '#1e1818', beard: false },
  },
  massie: {
    name: 'Thomas Massie',
    short: 'Massie',
    years: 'born 1971',
    place: 'Kentucky, United States',
    title: 'Mr. No',
    color: '#a8c878',
    idea:
      'Massie grew up in a small Kentucky town and studied engineering at MIT, where he invented ways to let people "touch" objects inside a computer. He turned that into a company with 24 patents, sold it, and went home to Kentucky. ' +
      'In Congress from 2012, he earned the nickname "Mr. No" by voting against bills, often alone, that he thought unconstitutional or unaffordable. He forced members back to Washington to vote on the 2020 pandemic relief bill, and teamed up with the Democrat Ro Khanna to force the release of the Epstein files. ' +
      'Critics said his lone "no" votes, such as against sanctions on North Korea, put purity ahead of results. After he broke with President Trump, Trump backed a challenger who beat him in 2026 in the most expensive House primary ever.',
    asks: 'Is it constitutional, and can we afford it?',
    work: 'His votes, speeches and posts (2012–2027)',
    tags: ['Constitution', 'Liberty', 'Debt hawk'],
    sprite: { dress: 'coat', coat: '#4a5262', hair: '#7a6e64', beard: false },
  },
  withers: {
    name: 'Dean Withers',
    short: 'Withers',
    years: 'born 2004',
    place: 'Colorado, United States',
    title: 'The Debater',
    color: '#78b0e8',
    idea:
      'Withers grew up in Grand Junction, Colorado, went to Catholic school, and backed Donald Trump before he was old enough to vote. After moving to a public high school in 2018 he swung to the left, and he has called January 6 almost "the nail in the coffin." ' +
      'He left the University of Colorado to stream full time before the 2024 election, and became known for taking on whole rooms of conservatives in Jubilee\'s "Surrounded" debates. He has millions of followers on TikTok and YouTube and writes a political newsletter. ' +
      'Critics call him a partisan entertainer rather than a thinker. In 2024, racist and homophobic messages he had written as a teenager resurfaced; he confirmed they were real and apologized.',
    asks: 'Who pays the price for this?',
    work: 'His livestreams, TikToks and Substack newsletter (2023– )',
    tags: ['Liberal', 'Debate', 'Gen Z'],
    sprite: { dress: 'coat', coat: '#5a6070', hair: '#6a4a32', beard: false },
  },
  jesus: {
    name: 'Jesus of Nazareth',
    short: 'Jesus',
    years: 'c. 4 BC – c. AD 30',
    place: 'Galilee and Judea',
    title: 'The Teacher from Nazareth',
    color: '#e8d8a0',
    idea:
      'Jesus grew up in the village of Nazareth, probably working as a builder, and in his thirties began wandering Galilee as a teacher and healer. ' +
      'He ate with outcasts, told stories about lost sheep and prodigal sons, and taught his followers to love their enemies and to forgive without limit. The authorities in Jerusalem saw him as a threat, and the Roman governor Pontius Pilate had him crucified. ' +
      'Christians believe he rose from the dead and is the Son of God. Nearly all historians agree he lived, but almost everything we know about him comes from the Gospels, written by his followers decades after his death.',
    asks: 'What does love ask of me here?',
    work: 'His teachings in the Gospels (written c. AD 65–100)',
    tags: ['Love of enemies', 'Forgiveness', 'The Kingdom of God'],
    sprite: { dress: 'robe', coat: '#e8e0d0', hair: '#4a3224', beard: true },
  },
  buddha: {
    name: 'Siddhartha Gautama, the Buddha',
    short: 'Buddha',
    years: 'c. 5th century BC',
    place: 'India and Nepal',
    title: 'The Awakened One',
    color: '#f0b850',
    idea:
      'Siddhartha was born a prince in the foothills of the Himalayas. At 29, after seeing old age, sickness and death for the first time, he left his palace, his wife and his newborn son to find an end to suffering. ' +
      'After years of starving himself, he rejected both luxury and harsh self-denial for a "Middle Way," and while meditating under a fig tree he "awoke." For the next 45 years he taught that suffering comes from craving and can end, and founded an order of monks and nuns. ' +
      'His teachings were passed down by memory for centuries before being written down. Critics, ancient and modern, have asked whether a man should abandon his family, even to seek enlightenment.',
    asks: 'Does this lead to the end of suffering?',
    work: 'His discourses in the Pali Canon (written down c. 1st century BC)',
    tags: ['Middle Way', 'Compassion', 'Letting go'],
    sprite: { dress: 'robe', coat: '#d87a2a', hair: '#1e1a1e', beard: false },
  },
  kirk: {
    name: 'Charlie Kirk',
    short: 'Kirk',
    years: '1993–2025',
    place: 'United States',
    title: 'The Activist',
    color: '#d85a4a',
    idea:
      'Kirk grew up in the Chicago suburbs and, at 18, skipped college to found Turning Point USA, which grew into one of the largest conservative youth groups in America. ' +
      'He became famous for his "Prove Me Wrong" tables, where he sat on college campuses and invited students who disagreed with him to argue on camera, and for a daily radio show. He urged young people to marry young, have children and go to church, and was a close ally of Donald Trump. ' +
      'Critics said his campus debates were staged for online clips; he spread false claims that the 2020 election was stolen and called the Civil Rights Act "a huge mistake." On September 10, 2025, he was shot and killed while speaking at Utah Valley University.',
    asks: 'Can you prove me wrong?',
    work: 'His campus debates, books and The Charlie Kirk Show (2012–2025)',
    tags: ['Conservatism', 'Campus debate', 'Faith and family'],
    sprite: { dress: 'coat', coat: '#f2f0ea', hair: '#5a3c2a', beard: false },
  },
  oppy: {
    name: 'Graham Oppy',
    short: 'Oppy',
    years: 'born 1960',
    place: 'Australia',
    title: 'The Friendly Atheist',
    color: '#7ac0b0',
    idea:
      'Oppy is a philosopher at Monash University in Melbourne and one of the world\'s leading experts on arguments about God. He is an atheist and a naturalist: he thinks the natural world is all there is. ' +
      'But he is famous for his fairness. He has spent decades taking believers\' best arguments seriously, debating them warmly in public, and arguing that no argument on either side is strong enough to win over every reasonable person, so thoughtful theists and atheists can both be rational. ' +
      'Critics reply that his test for a "successful" argument is so demanding that almost no argument about anything could pass it.',
    asks: 'Which view of the world fits the evidence best?',
    work: 'Arguing about Gods (2006) and The Best Argument against God (2013)',
    tags: ['Naturalism', 'Fair debate', 'Atheism'],
    sprite: { dress: 'coat', coat: '#86a8cc', hair: '#8a7c6e', beard: false },
  },
  chesterton: {
    name: 'G. K. Chesterton',
    short: 'Chesterton',
    years: '1874–1936',
    place: 'England',
    title: 'The Prince of Paradox',
    color: '#c89868',
    idea:
      'Chesterton was a huge man in a cape and a crumpled hat who wrote around 80 books, hundreds of poems and the Father Brown detective stories, and who loved to win arguments with jokes and paradoxes. ' +
      'In Orthodoxy (1908) he argued that Christianity was the great adventure that made sense of the world\'s strangeness. He defended tradition, ordinary people and common sense against the fashionable ideas of his day, and became a Catholic at 48. His friendly debates with atheists like George Bernard Shaw filled lecture halls. ' +
      'His writing also contains antisemitic passages, which critics have long condemned.',
    asks: 'What is this fence for, and have we forgotten?',
    work: 'Orthodoxy (1908), The Everlasting Man (1925) and The Thing (1929)',
    tags: ['Paradox', 'Tradition', 'Wonder'],
    sprite: { dress: 'coat', coat: '#3a3430', hair: '#5a4a40', beard: false },
  },
  kierkegaard: {
    name: 'Søren Kierkegaard',
    short: 'Kierkegaard',
    years: '1813–1855',
    place: 'Denmark',
    title: 'The Knight of Faith',
    color: '#a8a0d8',
    idea:
      'Kierkegaard was a thin, sharp-tongued Copenhagen writer who broke off his engagement to the woman he loved, Regine Olsen, and spent the rest of his short life writing about what it means to become a real self. ' +
      'He argued that the deepest truths can\'t be proved but must be lived, that faith is a "leap" made with passion and risk, and that "the crowd is untruth." He saved his fiercest attacks for the comfortable state church of Denmark, where, he said, everyone was called a Christian and so almost no one was. ' +
      'Many found him gloomy and self-absorbed, and he was mocked all over Copenhagen in his lifetime. He is now seen as the father of existentialism.',
    asks: 'How must I live, as this single person?',
    work: 'Fear and Trembling (1843), Philosophical Fragments (1844) and his attack on Christendom (1854–55)',
    tags: ['Leap of faith', 'The individual', 'Anxiety'],
    sprite: { dress: 'coat', coat: '#2a2a34', hair: '#7a5a40', beard: false },
  },
  gaines: {
    name: 'Myron Gaines',
    short: 'Gaines',
    years: 'born c. 1989',
    place: 'United States',
    title: 'The Red-Pill Coach',
    color: '#d8a040',
    idea:
      'Gaines co-hosts Fresh & Fit, a hugely popular podcast that coaches young men to become "high-value men" through money, fitness and dating strategy, and wrote the 2023 book Why Women Deserve Less. ' +
      'He tells young men that modern dating is rigged against them, that they should build wealth and status before anything else, and that men and women are not equal. In Louis Theroux\'s 2026 Netflix documentary on the "manosphere," he described his relationship as "one-way monogamy" and said he planned to take multiple wives. ' +
      'The Southern Poverty Law Center designates Fresh & Fit a hate group, and he has been widely condemned for misogynistic, racist and antisemitic remarks. YouTube demonetized the show in 2023 after an episode with the white nationalist Nick Fuentes.',
    asks: 'Is this what a high-value man would do?',
    work: 'Fresh & Fit (podcast) and Why Women Deserve Less (2023)',
    tags: ['Manosphere', 'Self-improvement', 'Red pill'],
    sprite: { dress: 'coat', coat: '#1e1e22', hair: '#1e1a1a', beard: true },
  },
  leo: {
    name: 'Pope Leo XIV',
    short: 'Pope Leo',
    years: 'born 1955',
    place: 'Chicago and Vatican City',
    title: 'The First American Pope',
    color: '#f0e8d0',
    idea:
      'Robert Prevost grew up in the Chicago suburbs, studied mathematics, and joined the Augustinian order of friars. He spent much of his life as a missionary and then a bishop in Peru, where he became a citizen. ' +
      'In May 2025 he was elected pope, the first from the United States. He took the name Leo after Leo XIII, the pope who defended workers during the Industrial Revolution, saying today\'s church must face a new revolution: artificial intelligence. He has made peace, the poor and human dignity the themes of his papacy. ' +
      'Abuse survivors\' groups have criticized how some abuse allegations against priests were handled while he was in charge, which his defenders dispute.',
    asks: 'Does this protect the dignity of every person?',
    work: 'His addresses and his exhortation Dilexi te (2025)',
    tags: ['Human dignity', 'Peace', 'The poor'],
    sprite: { dress: 'robe', coat: '#f2efe6', hair: '#8a8078', beard: false },
  },
  camus: {
    name: 'Albert Camus',
    short: 'Camus',
    years: '1913–1960',
    place: 'Algeria and France',
    title: 'The Rebel',
    color: '#e0c070',
    idea:
      'Camus grew up poor in Algiers, raised by a mother who was nearly deaf and could not read. He played goalkeeper, edited an underground Resistance newspaper in Nazi-occupied Paris, and won the Nobel Prize at 44. ' +
      'He believed life has no built-in meaning, which he called "the absurd," but that this is a reason to live fully and to revolt against injustice, not to despair. His novels The Stranger and The Plague made him the voice of a generation. He died in a car crash at 46. ' +
      'His refusal to back Algerian independence, and his call for a compromise instead, angered many on the left.',
    asks: 'How do we live, and stay decent, in an absurd world?',
    work: 'The Myth of Sisyphus (1942) and The Plague (1947)',
    tags: ['The absurd', 'Revolt', 'Decency'],
    sprite: { dress: 'coat', coat: '#7a6a50', hair: '#2a2220', beard: false },
  },
  sartre: {
    name: 'Jean-Paul Sartre',
    short: 'Sartre',
    years: '1905–1980',
    place: 'France',
    title: 'The Existentialist',
    color: '#90a8c0',
    idea:
      'Sartre was a short, cross-eyed, pipe-smoking Parisian who wrote philosophy, novels and plays in cafés, and with his lifelong partner Simone de Beauvoir became the most famous intellectual couple of the 20th century. ' +
      'His big idea: "existence precedes essence." There is no human nature or God-given purpose; we are "condemned to be free" and must invent ourselves through our choices. Pretending we have no choice is "bad faith." ' +
      'For years he defended the Soviet Union and Mao\'s China, staying silent about their crimes, which even friends found hard to forgive.',
    asks: 'What will you choose, and who will you become?',
    work: 'Being and Nothingness (1943) and Existentialism Is a Humanism (1946)',
    tags: ['Freedom', 'Choice', 'Bad faith'],
    sprite: { dress: 'coat', coat: '#3a3a3e', hair: '#3a3430', beard: false },
  },
  hume: {
    name: 'David Hume',
    short: 'Hume',
    years: '1711–1776',
    place: 'Scotland',
    title: 'The Great Skeptic',
    color: '#b8c890',
    idea:
      'Hume was a cheerful, heavy-set Scot whose first book, he said, "fell dead-born from the press." He went on to become a famous historian and the leading figure of the Scottish Enlightenment, and was Adam Smith\'s closest friend. ' +
      'He argued that we can never prove that the future will be like the past, that reason alone can\'t move us to act, and that morality rests on feeling, not logic. He doubted miracles and the arguments for God, which cost him two university jobs. ' +
      'He also wrote a footnote claiming that non-white peoples were naturally inferior, a view his own philosophy of evidence should have made him question.',
    asks: 'What does experience actually show?',
    work: 'A Treatise of Human Nature (1739–40) and Dialogues Concerning Natural Religion (1779)',
    tags: ['Skepticism', 'Experience', 'Sentiment'],
    sprite: { dress: 'coat', coat: '#5a6a48', hair: '#e8e4dc', beard: false },
  },
  spinoza: {
    name: 'Baruch Spinoza',
    short: 'Spinoza',
    years: '1632–1677',
    place: 'Netherlands',
    title: 'The Lens Grinder',
    color: '#9ad0d8',
    idea:
      'Spinoza was born into Amsterdam\'s Portuguese Jewish community, which at 23 expelled him for his "abominable heresies." He moved to a rented room, earned his living grinding lenses for microscopes and telescopes, and turned down a professorship to keep his freedom to think. ' +
      'In his Ethics he argued that God and Nature are one and the same, that everything happens by necessity, and that freedom and joy come from understanding the causes of things, including our own emotions. ' +
      'Both Jews and Christians condemned his books as atheism, and he died of a lung disease at 44, possibly from the glass dust he breathed.',
    asks: 'Do I understand the causes of this?',
    work: 'Theological-Political Treatise (1670) and Ethics (1677)',
    tags: ['God or Nature', 'Understanding', 'Freedom of thought'],
    sprite: { dress: 'coat', coat: '#2a2a30', hair: '#2a2020', beard: false },
  },
  descartes: {
    name: 'René Descartes',
    short: 'Descartes',
    years: '1596–1650',
    place: 'France and the Netherlands',
    title: 'The Doubter',
    color: '#c0a0d0',
    idea:
      'Descartes was a soldier, mathematician and late riser who invented the graph (x and y axes) and set out to rebuild all knowledge from scratch. ' +
      'He resolved to doubt everything that could possibly be doubted, even whether an evil demon was deceiving him, until he reached the one thing he couldn\'t doubt: "I think, therefore I am." From there he tried to prove God and the outside world, and argued that mind and body are two different kinds of thing. ' +
      'Critics have never agreed on how a non-physical mind could move a physical body, and he regarded animals as mere machines that feel no pain.',
    asks: 'What can I know for certain?',
    work: 'Discourse on the Method (1637), Meditations (1641) and The Passions of the Soul (1649)',
    tags: ['Doubt', 'Reason', 'Mind and body'],
    sprite: { dress: 'coat', coat: '#1e1e24', hair: '#2a2020', beard: false },
  },
  seneca: {
    name: 'Seneca',
    short: 'Seneca',
    years: 'c. 4 BC – AD 65',
    place: 'Rome',
    title: 'The Stoic Statesman',
    color: '#d0b080',
    idea:
      'Seneca was a Roman senator, playwright and Stoic philosopher who became tutor and then chief adviser to the young emperor Nero. ' +
      'His letters on how to face anger, grief, money and death are among the most readable works of philosophy ever written: live simply, master your passions, and remember that every day you are dying a little. ' +
      'But he preached simplicity while becoming one of the richest men in Rome, and stayed at Nero\'s side as the emperor turned murderous, even helping to explain away the killing of Nero\'s mother. In the end Nero ordered him to kill himself, and he did.',
    asks: 'Is this in my power, and does it make me better?',
    work: 'On Mercy (c. 55), On the Happy Life (c. 58) and Letters to Lucilius (c. 63–65)',
    tags: ['Stoicism', 'Self-mastery', 'Mortality'],
    sprite: { dress: 'robe', coat: '#e8e0cc', hair: '#3a3028', beard: false },
  },
  watts: {
    name: 'Alan Watts',
    short: 'Watts',
    years: '1915–1973',
    place: 'England and California',
    title: 'The Philosophical Entertainer',
    color: '#c8a0e0',
    idea:
      'Watts was an English schoolboy who fell in love with Buddhist books at 15, moved to America, became an Episcopal priest, then left the church and became the most popular voice of Zen and Taoism in the West. ' +
      'In books and hundreds of radio talks from a houseboat near San Francisco, he argued that the separate "skin-encapsulated ego" is an illusion, that life is a kind of play or dance rather than a race toward a goal, and that the present moment is the only one we ever have. He called himself a "philosophical entertainer," not a guru. ' +
      'Zen teachers said he understood the books better than the practice. He drank heavily, which contributed to his death at 58, and he left two marriages.',
    asks: 'What are you doing right now?',
    work: 'The Wisdom of Insecurity (1951), The Way of Zen (1957) and The Book (1966)',
    tags: ['Zen', 'The present moment', 'Life as play'],
    sprite: { dress: 'robe', coat: '#2a2a3a', hair: '#c8c4bc', beard: true },
  },
  singer: {
    name: 'Peter Singer',
    short: 'Singer',
    years: 'born 1946',
    place: 'Australia and the United States',
    title: 'The Effective Altruist',
    color: '#88c870',
    idea:
      'Singer is an Australian philosopher who taught for decades at Princeton and is often called the world\'s most influential living philosopher. ' +
      'His book Animal Liberation (1975) helped launch the animal rights movement by arguing that an animal\'s suffering counts just as much as a human\'s. His essay "Famine, Affluence, and Morality" (1972) argued that if you would ruin your shoes to save a drowning child, you should also give money to save children dying far away, and it helped inspire the "effective altruism" movement. ' +
      'He has also argued that parents and doctors may sometimes end the lives of severely disabled newborns, which has drawn fierce protests from disability rights groups.',
    asks: 'Which choice does the most good, counting everyone who can suffer?',
    work: 'Famine, Affluence, and Morality (1972), Animal Liberation (1975) and The Life You Can Save (2009)',
    tags: ['Utilitarianism', 'Animal rights', 'Effective giving'],
    sprite: { dress: 'coat', coat: '#7a3a5a', hair: '#e8e4dc', beard: false },
  },
  vance: {
    name: 'JD Vance',
    short: 'Vance',
    years: 'born 1984',
    place: 'Ohio, United States',
    title: 'The Voice of the Rust Belt',
    color: '#d0705a',
    idea:
      'Vance grew up poor in Middletown, Ohio, raised largely by his grandparents while his mother struggled with addiction. After serving as a Marine in Iraq and graduating from Yale Law School, he wrote Hillbilly Elegy (2016), a bestselling memoir about the decline of the white working class, then became a senator and, in 2025, Vice President of the United States. ' +
      'A Catholic convert who often cites Saint Augustine, he argues that love has a natural order (family first, then neighbors, then fellow citizens, then the rest of the world) and that America should put its own workers, families and borders ahead of global markets. ' +
      'In a private message in 2016 he called Donald Trump possibly "America\'s Hitler" before becoming his running mate. In 2024 he spread a false rumor that Haitian immigrants in Springfield, Ohio, were eating pets, and said he was willing to "create stories" to get the media\'s attention.',
    asks: 'Who do you owe first?',
    work: 'Hillbilly Elegy (2016)',
    tags: ['Populism', 'Family first', 'The working class'],
    sprite: { dress: 'coat', coat: '#1e2a44', hair: '#3a2a20', beard: true },
  },
  parfit: {
    name: 'Derek Parfit',
    short: 'Parfit',
    years: '1942–2017',
    place: 'England',
    title: 'The Philosopher Without a Self',
    color: '#9ad0e0',
    idea:
      'Parfit spent almost his whole career at All Souls College, Oxford, a college with no students, where he was free to think full time. He became one of the most admired moral philosophers of his age. ' +
      'His book Reasons and Persons (1984) used thought experiments about teleporters, split brains and duplicates to argue that personal identity is not what matters. A person is a chain of connected memories, plans and character traits, he said, and once you see that, your own death matters less and other people matter more. He also asked what we owe to generations not yet born. ' +
      'He was famously consumed by his work, wearing the same clothes and eating the same meals to save time. His second masterpiece, On What Matters, took decades and three volumes, and many critics remain unconvinced by its claim that the great moral theories are "climbing the same mountain on different sides."',
    asks: 'Does it matter whether it is really you?',
    work: 'Reasons and Persons (1984) and On What Matters (2011–2017)',
    tags: ['Personal identity', 'Thought experiments', 'Future generations'],
    sprite: { dress: 'coat', coat: '#e8e8e2', hair: '#e8e4dc', beard: false },
  },
  zhuangzi: {
    name: 'Zhuangzi',
    short: 'Zhuangzi',
    years: 'c. 369–286 BC',
    place: 'China',
    title: 'The Butterfly Dreamer',
    color: '#a0d8a0',
    idea:
      'Zhuangzi, or Master Zhuang, was a minor official in the state of Song who became, after Laozi, the greatest writer of Daoism. ' +
      'His book is full of jokes, talking animals and impossible creatures. He once dreamed he was a butterfly, and woke unsure whether he was Zhuangzi who had dreamed of being a butterfly, or a butterfly dreaming of being Zhuangzi. He mocked the moralists\' rules, praised the usefulness of being useless, and taught that life and death are only changes in the endless flow of the Dao. ' +
      'The Confucian philosopher Xunzi complained that Zhuangzi "was blinded by Heaven and did not know man." Critics say his detachment offers little help in building a just society, and scholars think only the first seven chapters of his book are his own.',
    asks: 'Why struggle against the way things flow?',
    work: 'The Zhuangzi (4th–3rd century BC)',
    tags: ['Daoism', 'Spontaneity', 'Freedom from convention'],
    sprite: { dress: 'robe', coat: '#5e6e52', hair: '#2a2420', beard: true },
  },
  rawls: {
    name: 'John Rawls',
    short: 'Rawls',
    years: '1921–2002',
    place: 'United States',
    title: 'The Architect of Fairness',
    color: '#7ab0e8',
    idea:
      'Rawls was a shy Harvard professor with a stammer who had fought as an infantryman in the Pacific in World War II. He became the most important political philosopher of the 20th century. ' +
      'In A Theory of Justice (1971) he asked what rules people would choose for their society from behind a "veil of ignorance," not knowing whether they would be born rich or poor, gifted or not. His answer: equal basic liberties for everyone, fair equality of opportunity, and inequalities only when they benefit the least advantaged. ' +
      'Critics on the right, like his colleague Robert Nozick, said his theory ignores what people have rightfully earned. Feminists such as Susan Moller Okin faulted him for barely examining injustice inside the family.',
    asks: 'Would you choose this rule if you did not know who you would be?',
    work: 'A Theory of Justice (1971) and Political Liberalism (1993)',
    tags: ['Justice as fairness', 'The veil of ignorance', 'The difference principle'],
    sprite: { dress: 'coat', coat: '#5a5a62', hair: '#9a9890', beard: false },
  },
  nozick: {
    name: 'Robert Nozick',
    short: 'Nozick',
    years: '1938–2002',
    place: 'United States',
    title: 'The Libertarian Philosopher',
    color: '#e0b060',
    idea:
      'Nozick, the son of a Russian-Jewish immigrant in Brooklyn, was Rawls\'s colleague at Harvard and a playful, brilliant writer who jumped from politics to knowledge to the meaning of life. ' +
      'His Anarchy, State, and Utopia (1974) answered Rawls: justice depends on how property was acquired and traded, not on patterns of who has what, and only a minimal state that protects people from force, theft and fraud can be justified. He also invented the "experience machine," asking whether you would plug into a device that gave you any pleasant experiences you wanted for life. ' +
      'Later he admitted that "the libertarian position I once propounded now seems to me seriously inadequate." Critics also note that almost no real property has the clean history of just acquisition his theory requires.',
    asks: 'Did everyone involved choose this freely?',
    work: 'Anarchy, State, and Utopia (1974) and The Examined Life (1989)',
    tags: ['Libertarianism', 'Free exchange', 'The minimal state'],
    sprite: { dress: 'coat', coat: '#5a4a3a', hair: '#3a2e28', beard: false },
  },
  wilde: {
    name: 'Oscar Wilde',
    short: 'Wilde',
    years: '1854–1900',
    place: 'Ireland and England',
    title: 'The Apostle of Art for Art\'s Sake',
    color: '#a8d870',
    idea:
      'Wilde was an Irish poet, novelist and playwright who became the most famous talker in London, known for his long hair, velvet clothes and green carnation, and for comedies like The Importance of Being Earnest. ' +
      'As the leading voice of the Aesthetic movement, he argued that art owes nothing to morality or usefulness. "All art is quite useless," he wrote, and "Life imitates Art far more than Art imitates Life." Beauty, for Wilde, needed no other excuse. ' +
      'He launched a reckless libel suit against the father of his lover, Lord Alfred Douglas, which exposed his private life and led to two years of hard labor for "gross indecency" under a law since abolished. His lavish spending and devotion to Douglas also left his wife and two sons in hardship.',
    asks: 'Is it beautiful?',
    work: 'The Picture of Dorian Gray (1891), Intentions (1891) and The Importance of Being Earnest (1895)',
    tags: ['Aestheticism', 'Art for art\'s sake', 'Wit'],
    sprite: { dress: 'coat', coat: '#3a2a4a', hair: '#5a3a28', beard: false },
  },
};

const DAYS = [
  // ---- No. 1 ----
  {
    panel: [
      { id: 'hobbes', seat: 'left' },
      { id: 'confucius', seat: 'back' },
      { id: 'mill', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Cameras',
        prompt:
          'Your city can put AI facial-recognition cameras on every street. Police say they will catch criminals and find missing children. What should the city do?',
        options: [
          { k: 'A', text: 'Install them everywhere and let police use them freely' },
          { k: 'B', text: "Don't install them. A city that must watch everyone has already failed" },
          { k: 'C', text: 'Install them, but police need a court warrant to search for a specific suspect' },
        ],
        rulings: {
          hobbes: {
            answer: 'A',
            why:
              "Keeping people safe is the whole reason government exists. The sovereign judges what is needed for peace, and checks on that power, like making police get warrants, only weaken it.",
            source: 'Leviathan, ch. 18 and 30',
          },
          mill: {
            answer: 'C',
            why:
              "Catching a specific criminal stops harm to others, so it's allowed. Watching everyone \"just in case\" is different. Mill warned that the government's power to prevent crime is far easier to abuse than its power to punish it.",
            source: 'On Liberty, ch. 5',
          },
          confucius: {
            answer: 'B',
            why:
              'Lead people with rules and punishments and they will dodge trouble but feel no shame. Lead them with virtue and they will become good. A ruler\'s character is the wind and the people are the grass. Cameras treat the symptom of bad leadership.',
            source: 'Analects 2.3 and 12.19',
          },
        },
      },
      {
        title: 'Growing Old',
        prompt:
          "Your country's population is aging fast. Soon there will be one retiree for every two workers. Who should carry the main responsibility for caring for the elderly?",
        options: [
          { k: 'A', text: 'Their families. Children should care for their aging parents' },
          { k: 'B', text: 'The government. Public pensions and care homes for everyone' },
          { k: 'C', text: "Each person. Save while you work, with government help only for those who truly can't" },
        ],
        rulings: {
          hobbes: {
            answer: 'B',
            why:
              'This one surprises people. Hobbes wrote that those who cannot support themselves "ought not to be left to the charity of private persons." Providing for them is a job for the laws of the state.',
            source: 'Leviathan, ch. 30',
          },
          mill: {
            answer: 'C',
            why:
              "Government shouldn't do what people can do for themselves. Doing it for them weakens their independence and grows the state's power. He did back public relief for the truly destitute, as a safety net.",
            source: 'On Liberty, ch. 5; Principles of Political Economy, Book V',
          },
          confucius: {
            answer: 'A',
            why:
              'Filial piety, the duty of children to honor and care for their parents, is the foundation of his ethics. He mocked people who only feed their parents: "even dogs and horses are fed." Care without reverence isn\'t care.',
            source: 'Analects 2.7 and 4.19',
          },
        },
      },
      {
        title: 'The Secret',
        prompt:
          "A government official discovers that the country's leaders misled the public about the reasons for a military operation. They have the documents. What should they do?",
        options: [
          { k: 'A', text: 'Leak the documents to journalists so the public knows' },
          { k: 'B', text: 'Confront their superiors in private and urge them to tell the truth' },
          { k: 'C', text: "Keep the secret. Judging matters of war isn't their job" },
        ],
        rulings: {
          hobbes: {
            answer: 'C',
            why:
              'Only the sovereign has the right to decide on war and peace. Hobbes called it a disease of the state when private citizens act on their own judgment of right and wrong against the ruler. Leaks invite the disorder he feared most.',
            source: 'Leviathan, ch. 18 and 29',
          },
          mill: {
            answer: 'A',
            why:
              'Mill opens his chapter on free speech by calling a free press one of the safeguards "against corrupt or tyrannical government." The public can only hold leaders to account if it knows the truth.',
            source: 'On Liberty, ch. 2',
          },
          confucius: {
            answer: 'B',
            why:
              "Asked how to serve a ruler, he said: don't deceive him, and stand up to him to his face. A loyal official objects directly to those above him, but doesn't take the business of an office he doesn't hold to the streets.",
            source: 'Analects 14.22 and 8.14',
          },
        },
      },
    ],
  },
  // ---- No. 2 ----
  {
    panel: [
      { id: 'kant', seat: 'left' },
      { id: 'laozi', seat: 'back' },
      { id: 'machiavelli', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Outbreak',
        prompt:
          "A new virus is spreading. Scientists don't yet know how deadly it is, and the worst-case estimates are frightening. What should the government tell the public?",
        options: [
          { k: 'A', text: 'Everything it knows, including the worst case, even if it causes panic' },
          { k: 'B', text: 'A calm, reassuring message, revealing more only when it has to' },
          { k: 'C', text: 'Very little. Quietly prepare hospitals and supplies without stirring people up' },
        ],
        rulings: {
          kant: {
            answer: 'A',
            why:
              'Kant held that lying is wrong whatever good it might do. He even argued you may not lie to a murderer who asks where your friend is hiding. ' +
              "Shaping the truth to steer people's feelings treats them as things to be managed, not as rational adults.",
            source: 'On a Supposed Right to Lie (1797); Groundwork, 4:429',
          },
          laozi: {
            answer: 'C',
            why:
              'The best rulers, Laozi said, are those the people barely know exist. When their work is done, the people say "we did it ourselves." ' +
              "He even wrote that the wise rulers of old didn't try to enlighten the people. Act quietly, and don't stir up fear.",
            source: 'Tao Te Ching, ch. 17 and 65',
          },
          machiavelli: {
            answer: 'B',
            why:
              'Machiavelli taught that people judge by what they see, not by what is real: "everyone sees what you appear to be, few touch what you are." ' +
              'A wise leader manages appearances to keep the public steady and the state secure.',
            source: 'The Prince, ch. 18',
          },
        },
      },
      {
        title: 'The Valley',
        prompt:
          'A company wants to build a huge dam in a remote mountain valley. It would bring cheap electricity and thousands of jobs, but it would flood an ancient forest and the land of 300 farming families. What should the government do?',
        options: [
          { k: 'A', text: 'Build it. Cheap power and jobs make the whole country stronger' },
          { k: 'B', text: 'Leave the valley as it is' },
          { k: 'C', text: 'Build it only if the families who live there freely agree to move' },
        ],
        rulings: {
          kant: {
            answer: 'C',
            why:
              "Kant's rule is that you must never treat people merely as a means to someone else's goals. " +
              "Moving the families against their will, however good the reasons, uses them as tools for the nation's benefit. With their free consent, it's a different matter.",
            source: 'Groundwork, 4:429',
          },
          laozi: {
            answer: 'B',
            why:
              '"The world is a sacred vessel," Laozi wrote. "It cannot be shaped by force. Whoever tries to shape it ruins it." ' +
              'He praised small, simple communities living contentedly where they are.',
            source: 'Tao Te Ching, ch. 29 and 80',
          },
          machiavelli: {
            answer: 'A',
            why:
              'Machiavelli advised rulers to encourage their citizens to farm and trade, and to reward anyone who improves the city or the state. ' +
              'A ruler is judged by results, and a stronger, richer country is the result that counts.',
            source: 'The Prince, ch. 21',
          },
        },
      },
      {
        title: 'The Hacker',
        prompt:
          'A 17-year-old breaks into the national tax system, damages nothing, and then emails officials explaining exactly how they got in. What should happen to them?',
        options: [
          { k: 'A', text: "Hire them for the government's cyber-security team" },
          { k: 'B', text: 'Prosecute them like any other intruder' },
          { k: 'C', text: 'Thank them quietly, fix the hole and let it go' },
        ],
        rulings: {
          kant: {
            answer: 'B',
            why:
              "For Kant, punishment isn't a tool for getting useful results. A court must punish someone only because they broke the law, never to gain some other benefit. " +
              "Good intentions don't erase the crime, and being useful doesn't buy an exemption.",
            source: 'The Metaphysics of Morals, 6:331',
          },
          laozi: {
            answer: 'C',
            why:
              '"To those who are good, I am good," Laozi wrote. "To those who are not good, I am also good, and so goodness is gained." ' +
              'The sage is always good at saving people and abandons no one. And the more laws are put on display, the more lawbreakers there will be.',
            source: 'Tao Te Ching, ch. 49, 27 and 57',
          },
          machiavelli: {
            answer: 'A',
            why:
              'Machiavelli praised rulers who honor talent and put skill to use wherever they find it. ' +
              'He also noted that rulers often find more loyalty in those they once suspected than in those they always trusted.',
            source: 'The Prince, ch. 20 and 21',
          },
        },
      },
    ],
  },
  // ---- No. 3 ----
  {
    panel: [
      { id: 'plato', seat: 'left' },
      { id: 'mozi', seat: 'back' },
      { id: 'aristotle', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Pension Plan',
        prompt:
          "Your country's pension system will run out of money in 15 years. Every fix is painful, and politicians keep putting it off. Who should design the plan?",
        options: [
          { k: 'A', text: "A panel of top experts with full authority. The public doesn't understand pensions" },
          { k: 'B', text: "A citizens' assembly: 100 ordinary people chosen at random, who hear from experts and then decide" },
          { k: 'C', text: 'Officials chosen by open competition from any background, promoted or removed on results' },
        ],
        rulings: {
          plato: {
            answer: 'A',
            why:
              'Plato compared a city to a ship. Would you let the passengers vote on who steers, or trust the navigator who has studied the stars and winds? ' +
              'Ruling well is a skill, and only those who truly know should hold the wheel.',
            source: 'Republic, Book VI (488a–489a)',
          },
          mozi: {
            answer: 'C',
            why:
              'Mozi wanted officials chosen purely for ability, even farmers and craftsmen: "officials are not forever noble, and the people are not forever humble." ' +
              'The capable are promoted and the incapable removed, all judged by whether they benefit the people.',
            source: "Mozi, 'Exalting the Worthy' (ch. 8–10)",
          },
          aristotle: {
            answer: 'B',
            why:
              'Aristotle argued that many ordinary people, each with a share of good sense, can together judge better than a few experts, just as a feast many contribute to beats a dinner paid for by one. ' +
              'And the guest, he noted, judges a meal better than the cook.',
            source: 'Politics, Book III, ch. 11',
          },
        },
      },
      {
        title: 'The Game',
        prompt:
          'A hugely popular video game rewards players for torturing characters in graphic detail. Millions of teenagers play it every day. What should the government do?',
        options: [
          { k: 'A', text: 'Discourage all entertainment like this. It wastes time and money that useful work needs' },
          { k: 'B', text: 'Allow it for adults only, with strict age limits' },
          { k: 'C', text: 'Ban it. The state must protect the stories young people grow up on' },
        ],
        rulings: {
          plato: {
            answer: 'C',
            why:
              'Plato wanted the city to supervise its storytellers, keeping the good stories and rejecting the bad, because what the young take in shapes their souls for life. ' +
              'Stories that make cruelty exciting had no place in his city.',
            source: 'Republic, Book II (377b–c) and Book III',
          },
          mozi: {
            answer: 'A',
            why:
              'Mozi famously opposed lavish music and entertainment. Not because it is unpleasant, he said, but because it does not feed the hungry, clothe the cold or rest the weary, ' +
              'and it pulls people away from productive work.',
            source: "Mozi, 'Against Music' (ch. 32)",
          },
          aristotle: {
            answer: 'B',
            why:
              'Aristotle wanted lawmakers to keep the young away from indecent shows until they were old enough for their education to protect them. ' +
              'Adults, he believed, could watch dark drama safely, and could even be purged of strong emotions by it.',
            source: 'Politics, Book VII, ch. 17; Poetics, ch. 6',
          },
        },
      },
      {
        title: 'The Gap',
        prompt:
          'In your country the richest 1% now own more than the poorer half of the population combined, and the gap keeps growing. What should be done?',
        options: [
          { k: 'A', text: 'Leaders should set an example of sharing, and reward people who help others' },
          { k: 'B', text: 'Set a limit: no one may own more than a fixed multiple of what the poorest own' },
          { k: 'C', text: 'Build up a broad middle class, so neither the very rich nor the very poor dominate' },
        ],
        rulings: {
          plato: {
            answer: 'B',
            why:
              'In his last work, the Laws, Plato proposed exactly this: no citizen could own more than four times the smallest holding, and anything above that went to the state. ' +
              'Extreme wealth and poverty, he said, breed the worst disease a city can have: civil strife.',
            source: 'Laws, Book V (744d–745a)',
          },
          mozi: {
            answer: 'A',
            why:
              'Mozi taught that those with wealth should share it with others. ' +
              'He said people follow what their rulers value, so if rulers prize and reward care for everyone, the people will quickly take it up.',
            source: "Mozi, 'Universal Love' (ch. 14–16) and 'Exalting the Worthy'",
          },
          aristotle: {
            answer: 'C',
            why:
              'Aristotle held that the best and most stable cities are run by a large middle class. ' +
              'The very rich tend to grow arrogant and the very poor resentful, while those in the middle are the most ready to listen to reason.',
            source: 'Politics, Book IV, ch. 11',
          },
        },
      },
    ],
  },
  // ---- No. 4 ----
  {
    panel: [
      { id: 'hanfei', seat: 'left' },
      { id: 'mencius', seat: 'back' },
      { id: 'locke', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Famine',
        prompt:
          'A drought has ruined the harvest. Some families are close to starving, while traders hold large stores of grain, waiting for prices to rise. What should the government do?',
        options: [
          { k: 'A', text: 'Give nothing away for free. People should earn what they get, even now' },
          { k: 'B', text: "Open the state's grain reserves and feed the hungry at once" },
          { k: 'C', text: 'Make the traders sell enough to keep everyone from starving, but leave the rest of their grain alone' },
        ],
        rulings: {
          hanfei: {
            answer: 'A',
            why:
              'Han Fei tells of a famine in the state of Qin. A minister begged the king to open the royal parks to feed the hungry, and the king refused. ' +
              'The law rewards people for merit; feeding everyone alike would break it, and a state that bends its law to save lives ends in disorder.',
            source: 'Han Feizi, ch. 35',
          },
          mencius: {
            answer: 'B',
            why:
              "Mencius rebuked a king who let his dogs and pigs eat people's food and wouldn't open the granaries while the starving died on the roads. " +
              'To say "it\'s not my fault, it\'s the harvest" is like stabbing a man and saying "it wasn\'t me, it was the knife."',
            source: 'Mencius 1A3',
          },
          locke: {
            answer: 'C',
            why:
              'Locke defended property strongly, but with a limit: "charity gives every man a title to so much out of another\'s plenty as will keep him from extreme want." ' +
              "No one may use their surplus to let others starve. Beyond that, the traders' grain is still their own.",
            source: 'First Treatise of Government, §42',
          },
        },
      },
      {
        title: 'The Old Laws',
        prompt:
          "Your country's legal code is 300 years old: thousands of pages of rules written for a world of horses and candles. What should be done with it?",
        options: [
          { k: 'A', text: 'Keep the time-tested laws and change them only with great care' },
          { k: 'B', text: "Scrap it and write a new code for today's world" },
          { k: 'C', text: 'Change it only through elected lawmakers, with every new law published for all to see' },
        ],
        rulings: {
          hanfei: {
            answer: 'B',
            why:
              'Han Fei mocked rulers who cling to old ways with the story of a farmer who saw a rabbit run into a tree stump and break its neck. ' +
              'He dropped his plow and waited by the stump for another, and became the laughingstock of his state. Times change, and the ways of governing must change with them.',
            source: "Han Feizi, ch. 49 ('The Five Vermin')",
          },
          mencius: {
            answer: 'A',
            why:
              'Mencius taught that even a wise ruler needs the methods handed down from the sage kings: no one, he said, has ever gone wrong by following the laws of the former kings. ' +
              "Good intentions alone can't govern a country.",
            source: 'Mencius 4A1',
          },
          locke: {
            answer: 'C',
            why:
              'For Locke, lawmaking belongs to the legislature the people have consented to, and it must rule by "established standing laws, promulgated and known to the people," not by sudden decrees. ' +
              'Reform is fine, but only through that trusted process.',
            source: 'Second Treatise, §131 and §134',
          },
        },
      },
      {
        title: 'The Empty Land',
        prompt:
          'A company has owned a large farm for 40 years but never used it. For the last 20, local families with nowhere else to go have farmed it and built homes there. The company now wants them evicted. What should happen?',
        options: [
          { k: 'A', text: 'The families keep the land. They are the ones who made it productive' },
          { k: 'B', text: 'The government buys the land and divides it into fair family plots' },
          { k: 'C', text: 'Evict them. The law of ownership must apply to everyone, without exceptions' },
        ],
        rulings: {
          hanfei: {
            answer: 'C',
            why:
              'Han Fei insisted the law must be applied the same way to everyone, high or low, and that rulers who bend it out of pity invite disorder. ' +
              '"The law does not fawn on the noble," he wrote, and it should not bend for the sympathetic either.',
            source: "Han Feizi, ch. 6 ('Having Regulations')",
          },
          mencius: {
            answer: 'B',
            why:
              '"Benevolent government must begin with land boundaries," Mencius said. People with a steady livelihood have a steady heart, ' +
              'so he urged rulers to lay out fair plots under his "well-field" system, so every family could support itself.',
            source: 'Mencius 3A3',
          },
          locke: {
            answer: 'A',
            why:
              'Locke said you come to own land by mixing your labor with it. And land left uncultivated "was still to be looked on as waste, and might be the possession of any other." ' +
              'Twenty years of farming gives the families the stronger claim.',
            source: 'Second Treatise, §27 and §38',
          },
        },
      },
    ],
  },
  // ---- No. 5 ----
  {
    panel: [
      { id: 'bentham', seat: 'left' },
      { id: 'burke', seat: 'back' },
      { id: 'wollstonecraft', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Scorecard',
        prompt:
          'Your government measures its success mainly by economic growth. Advisers propose a new official measure of how well the country is doing. What should it track?',
        options: [
          { k: 'A', text: 'Happiness. Survey everyone regularly and aim for the highest total' },
          { k: 'B', text: "Nothing new. Don't redesign the country around a single formula" },
          { k: 'C', text: 'Independence. How many people can support themselves and run their own lives' },
        ],
        rulings: {
          bentham: {
            answer: 'A',
            why:
              'Bentham wrote that "it is the greatest happiness of the greatest number that is the measure of right and wrong." ' +
              'He even sketched a method for measuring pleasures and pains by their intensity and how long they last. A national happiness score is his idea made real.',
            source: 'A Fragment on Government (1776); Principles of Morals and Legislation, ch. 4',
          },
          burke: {
            answer: 'B',
            why:
              "Burke distrusted grand designs drawn up on paper. The science of governing, he wrote, can't be learned from theory; " +
              'it takes more experience than anyone can gain in a lifetime. Societies are too complex to be steered by a single number.',
            source: 'Reflections on the Revolution in France (1790)',
          },
          wollstonecraft: {
            answer: 'C',
            why:
              'Wollstonecraft wrote that she had long considered independence "the grand blessing of life, the basis of every virtue." ' +
              'People kept dependent on others, as most women of her time were, can never fully use their reason.',
            source: 'A Vindication of the Rights of Woman, Dedication',
          },
        },
      },
      {
        title: 'The Charter',
        prompt:
          'Your country has no written bill of rights. Reformers want to adopt one that would let judges strike down any law that breaks it. What should the country do?',
        options: [
          { k: 'A', text: 'Adopt it. Every person has rights by nature, and the law must respect them' },
          { k: 'B', text: 'Reject it. Judge each law by whether it actually makes people better off' },
          { k: 'C', text: "Reject it. Protect freedom through the country's long-tested customs and institutions" },
        ],
        rulings: {
          bentham: {
            answer: 'B',
            why:
              'Bentham mocked the whole idea: "Natural rights is simple nonsense: natural and imprescriptible rights, rhetorical nonsense, nonsense upon stilts." ' +
              'Real rights come from laws, and laws should be judged by their results.',
            source: 'Anarchical Fallacies (written 1796)',
          },
          burke: {
            answer: 'C',
            why:
              'Burke argued that English liberties were not abstract "rights of man" but an "entailed inheritance" handed down from earlier generations. ' +
              'Rights rooted in long tradition, he believed, are far safer than rights drawn up on paper.',
            source: 'Reflections on the Revolution in France (1790)',
          },
          wollstonecraft: {
            answer: 'A',
            why:
              "Wollstonecraft's first famous book defended the idea that people are born with rights that come from reason, not from kings or custom. " +
              'She wrote it as a direct reply to Burke.',
            source: 'A Vindication of the Rights of Men (1790)',
          },
        },
      },
      {
        title: 'The Revolution',
        prompt:
          'In a neighboring country, huge crowds have overthrown an old, corrupt monarchy. The new leaders promise liberty and equality, but there are already reports of violence. How should your country respond?',
        options: [
          { k: 'A', text: 'Oppose it. Tearing down a whole society at once leads to terror' },
          { k: 'B', text: 'Welcome it. A corrupt system has fallen, and the people deserve their chance' },
          { k: 'C', text: 'Judge it by results: back the reforms that make people better off, and drop the rest' },
        ],
        rulings: {
          bentham: {
            answer: 'C',
            why:
              'Bentham welcomed many French reforms and was even made an honorary citizen of France. But he attacked their Declaration of Rights as dangerous nonsense. ' +
              'As always, he judged by results: keep what increases happiness, drop what does not.',
            source: 'Anarchical Fallacies; honorary French citizenship (1792)',
          },
          burke: {
            answer: 'A',
            why:
              'Burke predicted, years before the Terror, that the French Revolution would end in bloodshed and military rule. ' +
              'Destroy every institution at once, he warned, and you lose wisdom that took centuries to build.',
            source: 'Reflections on the Revolution in France (1790)',
          },
          wollstonecraft: {
            answer: 'B',
            why:
              'Wollstonecraft moved to Paris in 1792 to see the French Revolution for herself. Even after witnessing its violence, ' +
              "she blamed the old regime's corruption and defended the Revolution's goals in her history of it.",
            source: 'An Historical and Moral View of the French Revolution (1794)',
          },
        },
      },
    ],
  },
  // ---- No. 6 ----
  {
    panel: [
      { id: 'thoreau', seat: 'left' },
      { id: 'socrates', seat: 'back' },
      { id: 'arendt', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Database',
        prompt:
          "A new law requires doctors to upload every patient's full medical records to a government database. Many doctors believe it is wrong. What should a doctor who objects do?",
        options: [
          { k: 'A', text: 'Refuse alone, and accept jail if it comes' },
          { k: 'B', text: 'Obey the law, while arguing in public to get it changed' },
          { k: 'C', text: 'Organize with other doctors and refuse together, openly' },
        ],
        rulings: {
          thoreau: {
            answer: 'A',
            why:
              'Thoreau spent a night in jail for refusing to pay a tax that supported slavery and war. ' +
              '"Under a government which imprisons any unjustly," he wrote, "the true place for a just man is also a prison." One honest person refusing can begin to change things.',
            source: 'Civil Disobedience (1849)',
          },
          socrates: {
            answer: 'B',
            why:
              'Offered the chance to escape his death sentence, Socrates refused. He imagined the Laws of Athens telling him that a citizen must either persuade the city to change them or obey. ' +
              'Living under the laws is a kind of promise.',
            source: 'Plato, Crito (51b–52d)',
          },
          arendt: {
            answer: 'C',
            why:
              "Arendt argued that Thoreau's lone conscience was not enough. Real civil disobedience, she wrote, is the work of organized groups acting openly together: " +
              'people who share a view and want to change the law, not just keep their own hands clean.',
            source: "'Civil Disobedience' in Crises of the Republic (1972)",
          },
        },
      },
      {
        title: 'The Machines',
        prompt:
          'AI can now do most office work. Output is soaring, and the country could give everyone far more free time. What should people be encouraged to do with it?',
        options: [
          { k: 'A', text: 'Learn: free lifelong classes in philosophy, science and the arts' },
          { k: 'B', text: 'Take part in public life: local councils where every citizen helps govern' },
          { k: 'C', text: 'Live simply and work much less, needing fewer things' },
        ],
        rulings: {
          thoreau: {
            answer: 'C',
            why:
              'At Walden, Thoreau found that by working about six weeks a year he could pay for everything he needed, and the rest of the year was his own. ' +
              '"A man is rich," he wrote, "in proportion to the number of things which he can afford to let alone."',
            source: "Walden (1854), 'Economy' and 'Where I Lived'",
          },
          socrates: {
            answer: 'A',
            why:
              '"The unexamined life is not worth living," Socrates told the jury at his trial. ' +
              'He believed the greatest good for a person is to talk every day about virtue and to test themselves and others with questions.',
            source: 'Plato, Apology (38a)',
          },
          arendt: {
            answer: 'B',
            why:
              'Arendt warned that a society built around jobs faced a strange danger: "a society of laborers without labor." ' +
              'Freedom from work is empty unless people use it to act, speaking and deciding together as citizens. She admired local councils as places where that happens.',
            source: 'The Human Condition (1958); On Revolution (1963)',
          },
        },
      },
      {
        title: 'The Persuasion Machine',
        prompt:
          'An election is coming. AI can now write a different persuasive message for every single voter, aimed at their personal fears and hopes. What is the best defense?',
        options: [
          { k: 'A', text: 'Strong independent institutions, like courts, universities and a free press, that protect the facts' },
          { k: 'B', text: 'Live debates where candidates must answer hard questions face to face' },
          { k: 'C', text: 'Each citizen should tune out the noise and think for themselves' },
        ],
        rulings: {
          thoreau: {
            answer: 'C',
            why:
              'Thoreau had little patience for the news or the crowd. "Read not the Times," he wrote. "Read the Eternities." ' +
              'Each person must listen to their own conscience instead of being swept along by what everyone else is saying.',
            source: 'Life Without Principle (1863)',
          },
          socrates: {
            answer: 'B',
            why:
              'Socrates argued that rhetoric produces belief without knowledge, a kind of flattery, like pastry-cooking pretending to be medicine. ' +
              'The cure is dialogue: short questions and answers that test whether a claim can survive scrutiny.',
            source: 'Plato, Gorgias (454e–465d)',
          },
          arendt: {
            answer: 'A',
            why:
              'Arendt knew lies are as old as politics, but feared that mass manipulation could destroy the shared facts a free people needs. ' +
              "Truth survives, she argued, in independent refuges that politics can't control: the courts, the universities and a free press.",
            source: "'Truth and Politics' (1967)",
          },
        },
      },
    ],
  },
  // ---- No. 7 ----
  {
    panel: [
      { id: 'rousseau', seat: 'left' },
      { id: 'kautilya', seat: 'back' },
      { id: 'smith', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Steel Town',
        prompt:
          "Cheap foreign steel is flooding the market, and your country's steel towns are losing jobs fast. What should the government do?",
        options: [
          { k: 'A', text: 'Keep trade open. Buy the cheaper steel and help workers move into new industries' },
          { k: 'B', text: 'Let state officials manage trade: decide what may come in and set fair prices' },
          { k: 'C', text: 'Make the country self-sufficient. Produce what it needs at home, even at a higher cost' },
        ],
        rulings: {
          rousseau: {
            answer: 'C',
            why:
              'Drafting a constitution for the island of Corsica, Rousseau urged it to live from its own farms and crafts rather than foreign trade. ' +
              'Depending on others for what you need, he believed, is the first step to losing your freedom.',
            source: 'Constitutional Project for Corsica (1765)',
          },
          kautilya: {
            answer: 'B',
            why:
              "The Arthashastra puts trade under a state superintendent who controls imports, fixes prices and limits traders' profits, " +
              'so that neither foreign merchants nor speculators can harm the kingdom or its people.',
            source: 'Arthashastra, 2.16 and 4.2',
          },
          smith: {
            answer: 'A',
            why:
              '"If a foreign country can supply us with a commodity cheaper than we ourselves can make it, better buy it of them," Smith wrote. ' +
              'Shielding one industry makes everyone else pay more and keeps workers in less productive jobs.',
            source: 'The Wealth of Nations, Book IV, ch. 2',
          },
        },
      },
      {
        title: 'The Rising Neighbor',
        prompt:
          'A powerful neighbor is building up its military fast. A distant country on its far side offers your country a defense alliance. What should you do?',
        options: [
          { k: 'A', text: 'Join the alliance and box in the rising power from both sides' },
          { k: 'B', text: 'Trade with everyone, the neighbor included. Commerce makes nations friends' },
          { k: 'C', text: 'Stay out of alliances. Rely on a citizen army and your own strength' },
        ],
        rulings: {
          rousseau: {
            answer: 'C',
            why:
              'Advising Poland, Rousseau said a free nation should be defended by its own citizens, trained as a militia, not by hired soldiers or foreign protectors. ' +
              'A people that relies on others for its safety soon depends on them for everything.',
            source: 'Considerations on the Government of Poland (1772), ch. 12',
          },
          kautilya: {
            answer: 'A',
            why:
              "Kautilya's \"circle of states\" teaches that a kingdom's neighbor is its natural enemy, and the kingdom beyond that neighbor its natural friend. " +
              'Allying with the far side traps the rising power between you.',
            source: 'Arthashastra, Book 6, ch. 2',
          },
          smith: {
            answer: 'B',
            why:
              'Smith wrote that commerce "ought naturally to be, among nations, as among individuals, a bond of union and friendship." ' +
              "A rich neighbor is a better customer, and nations grow wealthy together, not at each other's expense.",
            source: 'The Wealth of Nations, Book IV, ch. 3',
          },
        },
      },
      {
        title: 'The Bribes',
        prompt:
          "Bribery is spreading through your government's offices, from building permits to tax inspections. What is the best way to root it out?",
        options: [
          { k: 'A', text: 'Shrink the bureaucracy and let citizens run more of their own affairs' },
          { k: 'B', text: 'Secretly test officials with bribes, and watch them with undercover agents' },
          { k: 'C', text: 'Pay officials according to how well they serve, and let rival providers compete' },
        ],
        rulings: {
          rousseau: {
            answer: 'A',
            why:
              '"As soon as public service ceases to be the chief business of the citizens," Rousseau wrote, "the State is not far from its fall." ' +
              'The more people hand public affairs to paid officials, the more those officials serve themselves.',
            source: 'The Social Contract, Book III, ch. 15',
          },
          kautilya: {
            answer: 'B',
            why:
              "The Arthashastra describes secret tests of ministers' honesty, tempting them through disguised agents. " +
              "It warns that just as you can't tell when a fish swimming in water drinks some of it, you can't tell when an official helps himself to state money. So watch them.",
            source: 'Arthashastra, 1.10 and 2.9',
          },
          smith: {
            answer: 'C',
            why:
              'Smith observed that "public services are never better performed than when their reward comes only in consequence of their being performed." ' +
              'Officials paid the same whatever they do, with no competition, have every reason to neglect their duties.',
            source: 'The Wealth of Nations, Book V, ch. 1',
          },
        },
      },
    ],
  },
  // ---- No. 8 ----
  {
    panel: [
      { id: 'kant', seat: 'left' },
      { id: 'lincoln', seat: 'back' },
      { id: 'hobbes', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Emergency',
        prompt:
          'Armed rebellion has broken out in part of your country. Rebel sympathizers are sabotaging railways, and local courts keep setting them free. Your generals want the power to hold suspects without trial. The legislature is not in session. What should the government do?',
        options: [
          { k: 'A', text: 'Hold anyone suspected without trial, for as long as the danger lasts. The ruler alone judges what safety requires' },
          { k: 'B', text: 'Grant the power now, and ask the legislature to approve it when it meets' },
          { k: 'C', text: 'Refuse. No one may be jailed without trial, whatever the danger' },
        ],
        rulings: {
          lincoln: {
            answer: 'B',
            why:
              'In 1861 Lincoln suspended habeas corpus, the right to challenge your jailing in court, before Congress could meet. He defended it plainly: "Are all the laws, but one, to go unexecuted, and the government itself go to pieces, lest that one be violated?" Then he asked Congress to back him.',
            source: 'Message to Congress in Special Session, July 4, 1861',
          },
          kant: {
            answer: 'C',
            why:
              'Kant rejected the old excuse that "necessity has no law": no emergency can turn a wrong into a right. "All politics must bend its knee before right," he wrote. A government that drops rights whenever it feels threatened has no rights left to protect.',
            source: 'Perpetual Peace (1795), Appendix I; Doctrine of Right, Introduction',
          },
          hobbes: {
            answer: 'A',
            why:
              'The sovereign exists to keep the peace, so he alone judges what peace requires, and no court or assembly may overrule him. Hobbes listed the belief that a ruler is bound by the ordinary laws among the "diseases" that destroy a state. In a rebellion, waiting for permission is how states die.',
            source: 'Leviathan, ch. 18 and 29',
          },
        },
      },
      {
        title: 'The War Chest',
        prompt:
          'War with a powerful neighbor now looks certain, and your treasury is nearly empty. How should the country prepare to pay for it?',
        options: [
          { k: 'A', text: 'Borrow heavily, print new paper money and add an income tax. Whatever it takes to win' },
          { k: 'B', text: "Take whatever it needs from citizens' property. No one's goods are off-limits when the state is in danger" },
          { k: 'C', text: 'Pay only from taxes raised now. Never borrow for war, so citizens feel what it costs' },
        ],
        rulings: {
          lincoln: {
            answer: 'A',
            why:
              'To fund the Civil War, Lincoln\'s government sold huge amounts of bonds, printed the first national paper money, the "greenbacks," and created the first federal income tax. He told Congress the paper money had been "unavoidable." Saving the Union came first; the bill could be paid afterward.',
            source: 'Legal Tender Act (1862); Annual Message to Congress, Dec. 1, 1862',
          },
          kant: {
            answer: 'C',
            why:
              'One of Kant\'s conditions for lasting peace: "No national debt shall be contracted in connection with the external affairs of the state." Borrowing makes war easy to start, because those who decide on it don\'t have to pay for it now.',
            source: 'Perpetual Peace (1795), First Section, Article 4',
          },
          hobbes: {
            answer: 'B',
            why:
              "Hobbes denied that subjects own their goods in a way that shuts out the sovereign. Property exists only because the sovereign protects it, so he may take what the common defense requires. Hobbes called the opposite belief, that a subject's property is absolute, a doctrine that tends to dissolve the state.",
            source: 'Leviathan, ch. 24 and 29',
          },
        },
      },
      {
        title: 'The Agitator',
        prompt:
          'In the middle of a war, a popular politician tours the country calling the war unjust and telling soldiers they should desert. What should the government do?',
        options: [
          { k: 'A', text: 'Jail him and ban his speeches. Only the state may decide what is taught about the war' },
          { k: 'B', text: 'Let him speak and publish freely. Soldiers must still obey orders while on duty' },
          { k: 'C', text: 'Arrest him for undermining the army, but spare him prison' },
        ],
        rulings: {
          lincoln: {
            answer: 'C',
            why:
              '"Must I shoot a simple-minded soldier boy who deserts," Lincoln asked, "while I must not touch a hair of a wily agitator who induces him to desert?" He defended the army\'s arrest of the anti-war congressman Clement Vallandigham in 1863, but spared him prison and had him sent behind Confederate lines instead.',
            source: 'Letter to Erastus Corning and others, June 12, 1863',
          },
          kant: {
            answer: 'B',
            why:
              '"Argue as much as you want and about whatever you want, but obey!" Kant summed up a free state this way: a soldier must follow orders on duty, but every citizen may publish criticism to the public. Freedom of the pen, he wrote, is the only safeguard of the people\'s rights.',
            source: 'What Is Enlightenment? (1784); On the Common Saying (1793)',
          },
          hobbes: {
            answer: 'A',
            why:
              '"The actions of men proceed from their opinions," Hobbes wrote, so governing opinions is part of keeping the peace. The sovereign judges which teachings are dangerous and what may be published. He blamed seditious preachers and pamphleteers for stirring up the English Civil War.',
            source: 'Leviathan, ch. 18; Behemoth (1681)',
          },
        },
      },
    ],
  },
  // ---- No. 9 ----
  {
    panel: [
      { id: 'camus', seat: 'left' },
      { id: 'churchill', seat: 'back' },
      { id: 'gandhi', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Invasion',
        prompt:
          "A tyrant's army has conquered most of your continent and is gathering across the sea to invade your country. You are badly outnumbered. What should your people do?",
        options: [
          { k: 'A', text: 'Lay down your arms. Let the invaders take the land, but never obey or help them, even at the cost of your lives' },
          { k: 'B', text: 'Fight back with everything, but never sink to their methods: no torture, no revenge on the innocent' },
          { k: 'C', text: 'Fight on the beaches, in the fields and in the streets. Never surrender, whatever the cost' },
        ],
        rulings: {
          churchill: {
            answer: 'C',
            why:
              'In June 1940, with France collapsing and Britain alone, Churchill told Parliament: "We shall fight on the beaches... we shall never surrender." Days earlier, some in his cabinet had wanted to ask Mussolini to broker a peace. Churchill refused: nations that went down fighting rose again, he told his ministers, but those that surrendered tamely were finished.',
            source: 'Speech to the House of Commons, June 4, 1940; remarks to his ministers, May 28, 1940',
          },
          gandhi: {
            answer: 'A',
            why:
              'In July 1940 Gandhi published an open letter, "To Every Briton," urging Britain to lay down its arms. Let Hitler and Mussolini take the island if they wanted it, he wrote, but refuse them your allegiance, even if it means being killed. Nonviolent noncooperation, he believed, would defeat any tyrant in the end.',
            source: '"To Every Briton," Harijan, July 6, 1940',
          },
          camus: {
            answer: 'B',
            why:
              'Camus edited an underground Resistance newspaper during the German occupation of France. In his Letters to a German Friend he explained what France was fighting for: it had taken up arms reluctantly, and it had to win without becoming like an enemy who believed everything was permitted. Years later he spoke out against torture even when his own country used it.',
            source: 'Letters to a German Friend (1943–44); Algerian Chronicles (1958)',
          },
        },
      },
      {
        title: 'The Bomb',
        prompt:
          "Your country is winning a long, brutal war, but invading the enemy's homeland could cost hundreds of thousands of lives. Scientists hand you a new bomb that can destroy a whole city in one blast. What should you do?",
        options: [
          { k: 'A', text: 'Use it. Ending the war now will save far more lives than it takes' },
          { k: 'B', text: 'Refuse it. Bombs cannot be beaten by counter-bombs, and violence only breeds more violence' },
          { k: 'C', text: 'Refuse it, and use its horror to build a world order in which no great power stands above the rest' },
        ],
        rulings: {
          churchill: {
            answer: 'A',
            why:
              'Churchill gave Britain\'s consent to the atomic bombing of Japan. Invading Japan, he later wrote, might have cost a million American and half a million British lives, so ending the war "at the cost of a few explosions" seemed "a miracle of deliverance."',
            source: 'The Second World War, vol. 6: Triumph and Tragedy (1953)',
          },
          gandhi: {
            answer: 'B',
            why:
              'After Hiroshima, Gandhi wrote that the atom bomb "will not be destroyed by counter-bombs, even as violence cannot be by counter-violence." The bomb, he said, had deadened the finest feeling that had sustained mankind for ages. Only nonviolence could save the world.',
            source: '"Atom Bomb and Ahimsa," Harijan, July 7, 1946',
          },
          camus: {
            answer: 'C',
            why:
              'Two days after Hiroshima, while most newspapers celebrated, Camus wrote in Combat that technical civilization had just reached its ultimate degree of savagery. Humanity now had to choose between hell and reason, he said, and the only answer was a genuine international organization in which the great powers had no more rights than smaller nations.',
            source: 'Editorial in Combat, Aug. 8, 1945',
          },
        },
      },
      {
        title: 'The Colony',
        prompt:
          'Your country rules a large colony overseas. Its people are demanding independence, and some are taking up arms. What should you do?',
        options: [
          { k: 'A', text: 'Leave now. Hand power to its people, even at the risk of chaos' },
          { k: 'B', text: 'Hold on. The empire keeps order, and you were not chosen to give it away' },
          { k: 'C', text: 'Stop the killing on both sides, then give its people equal rights and a real share of power, without cutting all ties' },
        ],
        rulings: {
          churchill: {
            answer: 'B',
            why:
              '"I have not become the King\'s First Minister in order to preside over the liquidation of the British Empire," Churchill declared in 1942. He had opposed self-government for India for over a decade, and he never stopped believing in the empire.',
            source: 'Speech at the Mansion House, Nov. 10, 1942',
          },
          gandhi: {
            answer: 'A',
            why:
              'In 1942 Gandhi launched the Quit India movement, demanding that Britain leave at once. "Leave India to God," he wrote. "If that is too much, then leave her to anarchy."',
            source: 'Harijan, May 24, 1942',
          },
          camus: {
            answer: 'C',
            why:
              "Camus grew up poor in French Algeria. When its war of independence broke out, he condemned both the rebels' bombings of civilians and the French army's torture, and in 1956 he went to Algiers to call for a civilian truce. He hoped for a federation in which Arabs and Europeans would share power as equals, and he opposed full separation.",
            source: 'Algerian Chronicles (1958); "Appeal for a Civilian Truce," Jan. 22, 1956',
          },
        },
      },
    ],
  },
  // ---- No. 10 ----
  {
    panel: [
      { id: 'mill', seat: 'left' },
      { id: 'douglass', seat: 'back' },
      { id: 'aristotle', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Ballot',
        prompt:
          'In your country only men who own property may vote. A reform is coming, but any bill that includes women will fail this year. What should the new voting law say?',
        options: [
          { k: 'A', text: 'Only those with the time and education to judge public affairs well' },
          { k: 'B', text: 'Every adult who can read and write, women included, with free schools for all' },
          { k: 'C', text: 'All men, rich or poor, now. Women will have to wait for the next fight' },
        ],
        rulings: {
          douglass: {
            answer: 'C',
            why:
              'Douglass had backed women\'s suffrage since 1848. But when the amendment giving Black men the vote was at stake, he refused to let it fail. ' +
              'Black men were being lynched in the South, he argued; their need for the ballot could not wait. It split him from old allies like Susan B. Anthony.',
            source: 'American Equal Rights Association meeting, May 1869',
          },
          mill: {
            answer: 'B',
            why:
              'Mill wanted the vote for women and men alike; sex, he said, is as irrelevant to it as height or hair colour. ' +
              'But he also wanted every voter to be able to read, write and do simple sums, with society making sure schooling was open to all. Literacy tests were later abused to keep Black Americans from voting, something Mill never intended.',
            source: 'Considerations on Representative Government (1861), ch. 8',
          },
          aristotle: {
            answer: 'A',
            why:
              'Aristotle thought that governing well takes leisure: time to think and to take part in public life. ' +
              'People who must work all day for their living, he argued, would not be full citizens in the best city. He also held that women and slaves should not rule, a view few defend today.',
            source: 'Politics, Book III, ch. 5 and Book VII, ch. 9',
          },
        },
      },
      {
        title: 'The Fresh Start',
        prompt:
          'A long injustice has ended. Millions of newly freed people start with no land, no money and little schooling. What should the government do first?',
        options: [
          { k: 'A', text: 'Require every child to be educated, and pay the school fees of families who can\'t' },
          { k: 'B', text: 'Guarantee them equal rights and the vote, then let them stand on their own' },
          { k: 'C', text: 'Give each family enough money to buy a small farm or start a business' },
        ],
        rulings: {
          douglass: {
            answer: 'B',
            why:
              'As slavery ended, everyone asked what should be done with the freed people. "Do nothing with us!" Douglass answered. ' +
              'He wanted justice, not charity: equal rights and the ballot, then "give him a chance to stand on his own legs."',
            source: '"What the Black Man Wants," April 1865',
          },
          mill: {
            answer: 'A',
            why:
              'Mill argued that the state should require every child to receive a good education, and pay the fees of the poorest families. ' +
              'But he did not want the state running all the schools itself, which would mould everyone to be exactly alike.',
            source: 'On Liberty, ch. 5',
          },
          aristotle: {
            answer: 'C',
            why:
              'Aristotle advised that public money be given to the poor in sums large enough to buy a small farm, or at least to start in trade or farming. ' +
              'Lasting prosperity for the poor, not handouts that vanish at once, is what keeps a city stable.',
            source: 'Politics, Book VI, ch. 5',
          },
        },
      },
      {
        title: 'The Daily Grind',
        prompt:
          'Most people in your country now work long hours at repetitive jobs for large companies. What should the nation aim for?',
        options: [
          { k: 'A', text: 'Hard work. Steady, honest labor is how ordinary people rise' },
          { k: 'B', text: 'More leisure: free time to think, learn and take part in public life is what work is for' },
          { k: 'C', text: 'Workers owning and running their companies together, and electing their own managers' },
        ],
        rulings: {
          douglass: {
            answer: 'A',
            why:
              'In his most popular lecture, "Self-Made Men," Douglass said there was no secret to rising in the world except work: patient, honest, determined work. ' +
              'He gave it hundreds of times, offering his own life as the proof.',
            source: '"Self-Made Men" (lecture, from 1859)',
          },
          mill: {
            answer: 'C',
            why:
              'Mill predicted the future lay in "the association of the labourers themselves": workers who own their company\'s capital together and work under managers they elect. ' +
              'It would turn bosses and hired hands into partners.',
            source: 'Principles of Political Economy, Book IV, ch. 7',
          },
          aristotle: {
            answer: 'B',
            why:
              '"We are busy so that we may have leisure," Aristotle wrote, "and make war so that we may live in peace." ' +
              'Work is a means, not the goal. A good life needs free time for friendship, thought and citizenship.',
            source: 'Nicomachean Ethics, Book X, ch. 7; Politics, Book VIII, ch. 3',
          },
        },
      },
    ],
  },
  // ---- No. 11 ----
  {
    panel: [
      { id: 'alexander', seat: 'left' },
      { id: 'diogenes', seat: 'back' },
      { id: 'epicurus', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Empire',
        prompt:
          'Your city has the strongest army in the region. It could conquer the quarreling cities around it and unite them all under one rule. What should it do?',
        options: [
          { k: 'A', text: 'Forget cities altogether: a wise person is a citizen of the whole world and needs no empire' },
          { k: 'B', text: 'Stay home. Power makes enemies; true safety comes from a quiet life among friends' },
          { k: 'C', text: 'Conquer them, then blend the peoples into one: shared offices, shared armies, mixed marriages' },
        ],
        rulings: {
          alexander: {
            answer: 'C',
            why:
              'Alexander did not just conquer Persia; he tried to merge it with Greece. At Susa he and some 80 of his officers married Persian noblewomen in a single ceremony, he trained 30,000 Persian youths to fight in his army, ' +
              'and at a feast at Opis he prayed for harmony and a partnership in rule between Macedonians and Persians.',
            source: 'Arrian, The Campaigns of Alexander, Book 7, ch. 4, 6 and 11',
          },
          diogenes: {
            answer: 'A',
            why:
              'Asked where he came from, Diogenes answered, "I am a citizen of the world." He mocked the pride of cities and kings alike: when Alexander himself stood over him and offered him anything he wished, ' +
              'Diogenes asked him to stand out of his sunlight.',
            source: 'Diogenes Laërtius, Lives, Book VI, 63; Plutarch, Life of Alexander, 14',
          },
          epicurus: {
            answer: 'B',
            why:
              'Epicurus taught that the wise avoid politics and power, which bring envy, enemies and fear. ' +
              'Some safety from other people can be won by power, he granted, but the surest safety comes from a quiet life, withdrawn from the crowd, among friends.',
            source: 'Principal Doctrines 7 and 14',
          },
        },
      },
      {
        title: 'The Silver Mine',
        prompt:
          'A rich vein of silver is found beneath your city. Soon every family could be wealthy. What should the city do with its fortune?',
        options: [
          { k: 'A', text: 'Ignore it. Wealth is a chain: the fewer things you need, the freer you are' },
          { k: 'B', text: 'Spend it boldly on great deeds and generous gifts, keeping only your hopes' },
          { k: 'C', text: 'Enjoy simple comforts with friends, but don\'t chase more: wealth beyond natural needs adds no pleasure' },
        ],
        rulings: {
          alexander: {
            answer: 'B',
            why:
              'Setting out to conquer Asia, Alexander gave away nearly all the royal lands and revenues to his companions. ' +
              'When one of them asked what he was keeping for himself, he answered, "My hopes."',
            source: 'Plutarch, Life of Alexander, 15',
          },
          diogenes: {
            answer: 'A',
            why:
              'Diogenes owned a cloak, a staff and a bag. When he saw a child drinking from cupped hands, he threw away his cup, saying a child had beaten him in plain living. ' +
              'It is godlike, he said, to need nothing, and nearly godlike to need very little.',
            source: 'Diogenes Laërtius, Lives, Book VI, 37 and 105',
          },
          epicurus: {
            answer: 'C',
            why:
              'Epicurus called pleasure the goal of life, yet he lived on bread and water, with a little pot of cheese for a feast. Natural desires are easy to satisfy, he argued, while the desire for riches has no limit: ' +
              '"If you wish to make Pythocles rich, do not add to his money, but subtract from his desires."',
            source: 'Letter to Menoeceus; Fragment 135 (Usener)',
          },
        },
      },
      {
        title: 'The Memorial',
        prompt:
          'A beloved leader has died. The city wants to spend a fortune on the grandest tomb and funeral the world has ever seen. What should it do?',
        options: [
          { k: 'A', text: 'Skip the grand tomb. Remember the dead with a simple meal among friends each year' },
          { k: 'B', text: 'Build it. Great love deserves a great monument, whatever it costs' },
          { k: 'C', text: 'Spend nothing. Leave the body outside the walls; the dead feel nothing' },
        ],
        rulings: {
          alexander: {
            answer: 'B',
            why:
              'When his closest friend Hephaestion died, Alexander was wild with grief. He ordered a funeral pyre in Babylon said to have cost more than 10,000 talents, a staggering fortune, ' +
              'and asked an oracle whether Hephaestion could be worshipped as a hero.',
            source: 'Arrian, The Campaigns of Alexander, Book 7, ch. 14; Diodorus Siculus, Book 17, ch. 115',
          },
          diogenes: {
            answer: 'C',
            why:
              'Asked how he wished to be buried, Diogenes said to throw his body outside the walls for the animals. ' +
              'When friends objected, he asked what harm the beasts could do him if he could feel nothing.',
            source: 'Cicero, Tusculan Disputations 1.104; Diogenes Laërtius, Lives, Book VI, 79',
          },
          epicurus: {
            answer: 'A',
            why:
              '"Death is nothing to us," Epicurus wrote, since where death is, we are not. ' +
              'In his will he asked for no monument, only that his friends gather each year on his birthday, and on the twentieth of every month, to remember him and their life together.',
            source: 'Letter to Menoeceus; his will, in Diogenes Laërtius, Lives, Book X, 18',
          },
        },
      },
    ],
  },
  // ---- No. 12 ----
  {
    panel: [
      { id: 'socrates', seat: 'left' },
      { id: 'mandela', seat: 'back' },
      { id: 'locke', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'After the Dictatorship',
        prompt:
          'A long dictatorship has finally ended. For decades its police tortured and killed opponents, and many of those officers are still at work. What should the new government do?',
        options: [
          { k: 'A', text: 'Spare them prison if peace requires it, but make sure every victim is paid compensation' },
          { k: 'B', text: 'Offer amnesty to anyone who confesses everything in public, and try those who don\'t' },
          { k: 'C', text: 'Put the guilty on trial and punish them. Justice is owed, even to the wrongdoer' },
        ],
        rulings: {
          mandela: {
            answer: 'B',
            why:
              'Under Mandela, South Africa created the Truth and Reconciliation Commission. Those who fully confessed politically motivated crimes in public hearings could receive amnesty; ' +
              'those who lied or stayed silent could still be prosecuted. The truth, told openly, was the price of forgiveness.',
            source: 'Promotion of National Unity and Reconciliation Act (1995)',
          },
          socrates: {
            answer: 'C',
            why:
              'In the Gorgias, Socrates argues that the worst thing for a wrongdoer is to escape punishment. ' +
              'Just punishment is like medicine: it frees the soul of its injustice. Letting criminals go is no kindness to them.',
            source: "Plato's Gorgias (476a–480d)",
          },
          locke: {
            answer: 'A',
            why:
              'Locke drew a careful line. The government may pardon crimes when the public good calls for it, ' +
              'but it "cannot remit the satisfaction due to any private man for the damage he has received." The victims\' right to compensation belongs to them alone.',
            source: 'Second Treatise of Government, §11',
          },
        },
      },
      {
        title: 'The Last Resort',
        prompt:
          'Your government has banned the main opposition movement and jailed its leaders. Police have fired on a peaceful protest, killing dozens. What may the opposition do now?',
        options: [
          { k: 'A', text: 'Turn to sabotage: damage government property, but never take a life' },
          { k: 'B', text: 'No violence. Keep trying to persuade, and accept the penalties' },
          { k: 'C', text: 'The government has broken its trust. The people may rise up and replace it' },
        ],
        rulings: {
          mandela: {
            answer: 'A',
            why:
              'After police killed 69 protesters at Sharpeville and the ANC was banned, Mandela helped launch a campaign of sabotage. ' +
              'At his trial he explained why: it "did not involve loss of life," and so offered the best hope for future peace between the races.',
            source: 'Statement at the Rivonia Trial, April 20, 1964',
          },
          socrates: {
            answer: 'B',
            why:
              'Socrates held that one must never do wrong, even in return for wrong. A citizen must either persuade the city to change, or accept what it commands. ' +
              'He himself refused to escape his own unjust death sentence.',
            source: "Plato's Crito (49b–51c)",
          },
          locke: {
            answer: 'C',
            why:
              'For Locke, a government that turns its force against the people it was meant to protect has dissolved itself. ' +
              'When there is no one on earth left to appeal to, the people may "appeal to heaven" and set up a new government.',
            source: 'Second Treatise of Government, §168, §222 and §242',
          },
        },
      },
      {
        title: 'The School',
        prompt:
          'Your country is rebuilding its schools from scratch. They can be excellent at one thing above all. What should it be?',
        options: [
          { k: 'A', text: 'Questioning: teach students to examine every belief, starting with their own' },
          { k: 'B', text: 'Good character and habits first. Book learning matters less' },
          { k: 'C', text: 'Skills and qualifications, so any child can rise, whatever their background' },
        ],
        rulings: {
          mandela: {
            answer: 'C',
            why:
              '"Education is the great engine of personal development," Mandela wrote. ' +
              '"It is through education that the daughter of a peasant can become a doctor, that the son of a mineworker can become the head of the mine."',
            source: 'Long Walk to Freedom (1994)',
          },
          socrates: {
            answer: 'A',
            why:
              'At his trial, Socrates said he could not stop questioning people even to save his life, because "the unexamined life is not worth living." ' +
              'Real learning begins when you discover that you don\'t know what you thought you knew.',
            source: "Plato's Apology (38a)",
          },
          locke: {
            answer: 'B',
            why:
              'Locke\'s book on education puts "virtue as the first and most necessary" goal, then wisdom and good manners. ' +
              'Reading, writing and learning come last: necessary, he says, but not the chief business of education.',
            source: 'Some Thoughts Concerning Education (1693), §134–135 and §147',
          },
        },
      },
    ],
  },
  // ---- No. 13 ----
  {
    panel: [
      { id: 'keynes', seat: 'left' },
      { id: 'fdr', seat: 'back' },
      { id: 'hayek', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'Too Much and Too Little',
        prompt:
          'The richest families in your country keep getting richer, while many others struggle to pay for the basics. Is that unjust?',
        options: [
          { k: 'A', text: 'Judge a country by whether those with too little have enough, not by how much more the rich gain' },
          { k: 'B', text: 'Not if everyone plays by the same rules. Forcing equal results would mean treating people unequally' },
          { k: 'C', text: 'Some inequality is healthy, but gaps this wide are not. Taxes should narrow them' },
        ],
        rulings: {
          fdr: {
            answer: 'A',
            why:
              '"The test of our progress is not whether we add more to the abundance of those who have much; it is whether we provide enough for those who have too little," Roosevelt said at his second inauguration. Later he called for a "second Bill of Rights," with a right to a job, a home, medical care and an education, because "necessitous men are not free men."',
            source: 'Second Inaugural Address, Jan. 20, 1937; State of the Union, Jan. 11, 1944',
          },
          hayek: {
            answer: 'B',
            why:
              'Hayek held that a free society owes people equality before the law, not equal incomes. Because people differ, treating them by the same rules will always produce unequal results, and the only way to make them equal would be to treat them differently. He did support a basic minimum for anyone who falls below it.',
            source: 'The Constitution of Liberty (1960), ch. 6; The Road to Serfdom (1944), ch. 9',
          },
          keynes: {
            answer: 'C',
            why:
              'Keynes named the "arbitrary and inequitable distribution of wealth and incomes" as one of the two great faults of modern economies. Some inequality was justified, he thought, since "it is better that a man should tyrannise over his bank balance than over his fellow-citizens," but not gaps as wide as those of his day, and he backed income and inheritance taxes to narrow them.',
            source: 'The General Theory (1936), ch. 24',
          },
        },
      },
      {
        title: 'The National Plan',
        prompt:
          'Some say the economy is too important to be left to chance, and the government should plan it. Should it?',
        options: [
          { k: 'A', text: 'No. No planner can know what millions of people know, and central planning leads to serfdom' },
          { k: 'B', text: 'Not in detail. Let markets decide what gets made, but have the state keep total spending high enough to employ everyone' },
          { k: 'C', text: 'Yes, where markets have failed: plan whole regions, and keep experimenting until something works' },
        ],
        rulings: {
          keynes: {
            answer: 'B',
            why:
              'Keynes saw "no reason to suppose" that markets badly misuse the workers and machines they do employ. Where they fail is in how many they employ. So the state should steer total spending and investment, and otherwise leave private enterprise alone.',
            source: 'The General Theory, ch. 24 (1936)',
          },
          fdr: {
            answer: 'C',
            why:
              '"The country demands bold, persistent experimentation," Roosevelt said in 1932. "Take a method and try it. If it fails, admit it frankly and try another. But above all, try something." As president he created the Tennessee Valley Authority to plan dams, electricity and farming for a whole river basin.',
            source: 'Address at Oglethorpe University, May 22, 1932',
          },
          hayek: {
            answer: 'A',
            why:
              "Hayek argued that no planner could gather the knowledge scattered among millions of people, which prices bring together. To make a single plan work, the state has to override people's own choices, and step by step a planned economy becomes an unfree society.",
            source: 'The Road to Serfdom (1944)',
          },
        },
      },
      {
        title: 'The Money Question',
        prompt:
          'A 20-year-old asks for your advice: is getting rich a worthy goal for a life?',
        options: [
          { k: 'A', text: 'For now, yes. The pursuit of money builds the wealth that will end want. One day, loving money will look like a sickness' },
          { k: 'B', text: 'Yes, as a means. Money is one of the great tools of freedom: it lets you pursue whatever ends you choose' },
          { k: 'C', text: 'No. Happiness lies in the joy of achievement and creative work, not in simply having money' },
        ],
        rulings: {
          keynes: {
            answer: 'A',
            why:
              'Keynes predicted that within a century growth would solve the problem of want, and people might work fifteen hours a week. Then the love of money as a possession would be seen as "a somewhat disgusting morbidity." But not yet: "Avarice and usury and precaution must be our gods for a little longer still."',
            source: '"Economic Possibilities for Our Grandchildren" (1930)',
          },
          hayek: {
            answer: 'B',
            why:
              'Hayek argued that people rarely want money for its own sake. Money is "one of the greatest instruments of freedom ever invented by man," because it lets each person decide what to do with what they earn, instead of a planner deciding what they may have.',
            source: 'The Road to Serfdom (1944), ch. 7',
          },
          fdr: {
            answer: 'C',
            why:
              '"Happiness lies not in the mere possession of money; it lies in the joy of achievement, in the thrill of creative effort," Roosevelt said in his first inaugural, as the banks were collapsing. He blamed the crash on "the mad chase of evanescent profits" and called for "social values more noble than mere monetary profit."',
            source: 'First Inaugural Address, Mar. 4, 1933',
          },
        },
      },
    ],
  },
  // ---- No. 14 ----
  {
    panel: [
      { id: 'plato', seat: 'left' },
      { id: 'marcus', seat: 'back' },
      { id: 'machiavelli', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Letters',
        prompt:
          'A popular general declared himself ruler and marched on the capital, but his own soldiers killed him. His captured letters name everyone who secretly backed him, including many senators. What should the ruler do?',
        options: [
          { k: 'A', text: 'Burn the letters unread, and pardon nearly everyone' },
          { k: 'B', text: 'Put the leaders on public trial under the law, and leave their families untouched' },
          { k: 'C', text: 'Read them, strike every dangerous name in one swift blow, then reassure the rest' },
        ],
        rulings: {
          marcus: {
            answer: 'A',
            why:
              'When the general Avidius Cassius rebelled in 175, Marcus said he wished he could have pardoned him. ' +
              'The historian Ammianus says he burned the rebel\'s letters unopened, so he would never learn who had plotted against him, and Cassius Dio records that he spared nearly all who had joined the revolt.',
            source: 'Ammianus Marcellinus, History 21.16; Cassius Dio, Roman History, Book 72 (71)',
          },
          machiavelli: {
            answer: 'C',
            why:
              'Machiavelli taught that harsh measures should be done "all at one time," so that people taste them less and resent them less, while benefits are handed out little by little. ' +
              'A ruler who punishes slowly keeps everyone afraid.',
            source: 'The Prince, ch. 8',
          },
          plato: {
            answer: 'B',
            why:
              'Plato\'s Laws treat rebellion against the laws as the gravest crime, to be judged by a court. ' +
              'But he insisted the children of a condemned rebel must not be punished for their parent\'s crime, nor share the disgrace.',
            source: 'Laws, Book IX (855a and 856c–d)',
          },
        },
      },
      {
        title: 'The Heir',
        prompt:
          'An aging ruler must name a successor. There are no elections. What is the best way to choose who rules next?',
        options: [
          { k: 'A', text: 'A system that tests children from every family and trains the best for decades' },
          { k: 'B', text: 'The ruler\'s own child, raised from birth for the role' },
          { k: 'C', text: 'Adopt the most capable proven leader you can find, as Rome\'s best emperors did' },
        ],
        rulings: {
          marcus: {
            answer: 'B',
            why:
              'For over eighty years, Rome\'s emperors had adopted the ablest man they could find. Marcus broke the pattern and made his own son, Commodus, his co-ruler and heir. ' +
              'Commodus turned out to be one of Rome\'s worst emperors. Even the wisest can\'t judge their own children fairly.',
            source: 'Cassius Dio, Roman History, Book 72; Historia Augusta, Life of Marcus',
          },
          machiavelli: {
            answer: 'C',
            why:
              'Machiavelli noticed that nearly every Roman emperor who inherited the throne was bad, while the five who came to it by adoption, from Nerva to Marcus himself, were all good. ' +
              'Choosing a proven successor beats trusting to birth.',
            source: 'Discourses on Livy, Book I, ch. 10',
          },
          plato: {
            answer: 'A',
            why:
              'In the Republic, children of every class are tested from youth, and the best train and serve for decades, ruling only at fifty. ' +
              'A ruler\'s child gets no special claim, and a farmer\'s child can rise to the top.',
            source: 'Republic, Book III (415a–c) and Book VII (535a–540b)',
          },
        },
      },
      {
        title: 'The Critics',
        prompt:
          'Pamphlets attacking the ruler appear every day. Some make fair points; many are cruel or simply false. What should be done about them?',
        options: [
          { k: 'A', text: 'Nothing may be published until official censors approve it' },
          { k: 'B', text: 'Make critics bring their charges openly in court, and punish those who spread slander' },
          { k: 'C', text: 'Let them write. Hear the fair points and ignore the insults' },
        ],
        rulings: {
          marcus: {
            answer: 'C',
            why:
              'Marcus thanked his teachers for the idea of a state with the same law for all and free speech for all. ' +
              '"If someone can show me that I think or act wrongly, I will gladly change," he wrote; it is the truth he seeks, and truth never harmed anyone.',
            source: 'Meditations 1.14 and 6.21',
          },
          machiavelli: {
            answer: 'B',
            why:
              'Machiavelli praised Rome for letting citizens openly accuse anyone, even the powerful, before the people or the courts. ' +
              'But secret slander, he wrote, is as harmful to a republic as open accusation is useful, and slanderers should be punished.',
            source: 'Discourses on Livy, Book I, ch. 7 and 8',
          },
          plato: {
            answer: 'A',
            why:
              'Plato would let no writer show their work to the public until official guardians of the laws had approved it. ' +
              'What citizens read and hear shapes their souls, he believed, so the city cannot leave it to chance.',
            source: 'Laws, Book VII (801c–d); Republic, Books II–III',
          },
        },
      },
    ],
  },
  // ---- No. 15 ----
  {
    panel: [
      { id: 'lincoln', seat: 'left' },
      { id: 'king', seat: 'back' },
      { id: 'confucius', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The War Abroad',
        prompt:
          'Your country is fighting a war overseas that you believe is unjust. You are a respected public figure, and your allies beg you to stay quiet. What should you do?',
        options: [
          { k: 'A', text: 'Criticize how the war began, but keep voting to supply the soldiers fighting it' },
          { k: 'B', text: 'Refuse to advise on it or help plan it, and quietly step away' },
          { k: 'C', text: 'Speak out loudly against the war, even if it costs you friends and support' },
        ],
        rulings: {
          king: {
            answer: 'C',
            why:
              'In 1967 King came out against the Vietnam War, though allies warned it would hurt the civil rights movement, and many newspapers and leaders turned on him. ' +
              '"A time comes when silence is betrayal," he said.',
            source: '"Beyond Vietnam," Riverside Church, April 4, 1967',
          },
          lincoln: {
            answer: 'A',
            why:
              'As a young congressman, Lincoln challenged the president to show the exact "spot" where the Mexican War had begun, and voted that it had been started unnecessarily. ' +
              'Yet he later reminded voters that whenever money or supplies for the soldiers came up, he always voted for them.',
            source: 'Spot Resolutions (1847); Lincoln–Douglas debate at Ottawa, Aug. 21, 1858',
          },
          confucius: {
            answer: 'B',
            why:
              'When Duke Ling of Wei asked Confucius about military tactics, he replied that he had studied ritual, not war, and left Wei the very next day. ' +
              'A person of virtue does not lend his name to a ruler who has lost the Way.',
            source: 'Analects 15.1',
          },
        },
      },
      {
        title: 'The Wait',
        prompt:
          'An old injustice is built into your country\'s laws, and powerful groups profit from it. Nearly everyone now agrees it must end. How should it end?',
        options: [
          { k: 'A', text: 'Now. "Wait" almost always means "never"' },
          { k: 'B', text: 'Phase it out by law over a set number of years, and compensate those who lose out' },
          { k: 'C', text: 'Laws alone can\'t do it. Leaders must change hearts by their own example, which takes a generation' },
        ],
        rulings: {
          king: {
            answer: 'A',
            why:
              'Writing from a Birmingham jail to clergy who urged patience, King answered: "This \'Wait\' has almost always meant \'Never.\'" ' +
              'Justice too long delayed, he said, is justice denied.',
            source: 'Letter from Birmingham Jail (1963)',
          },
          lincoln: {
            answer: 'B',
            why:
              'In 1862 Lincoln proposed constitutional amendments to end slavery gradually, by 1900, with the government paying slaveholders for their losses. ' +
              'It would cost less than the war, he argued. The plan paid the owners, not the enslaved; Congress never adopted it, and the war ended slavery sooner.',
            source: 'Annual Message to Congress, Dec. 1, 1862',
          },
          confucius: {
            answer: 'C',
            why:
              'Rules and punishments, Confucius taught, make people avoid trouble but not feel shame; only example changes hearts. ' +
              'And it is slow: "Even with a true king, it would surely take a generation for goodness to prevail."',
            source: 'Analects 2.3 and 13.12',
          },
        },
      },
      {
        title: 'The Law',
        prompt:
          'Your city passes a law barring one group of citizens from public parks and libraries. Requests to hold protests have been refused. What should citizens who oppose the law do?',
        options: [
          { k: 'A', text: 'Refuse office and honors from a government that has lost its way, and step back from public life' },
          { k: 'B', text: 'Break it openly and peacefully, and willingly accept jail' },
          { k: 'C', text: 'Obey it while it stands, and fight to repeal it through elections, courts and the press' },
        ],
        rulings: {
          king: {
            answer: 'B',
            why:
              'King argued that "one has a moral responsibility to disobey unjust laws." But one must do it "openly, lovingly, and with a willingness to accept the penalty." ' +
              'Accepting jail shows the deepest respect for law, while exposing the injustice to everyone.',
            source: 'Letter from Birmingham Jail (1963)',
          },
          lincoln: {
            answer: 'C',
            why:
              'As a young man, Lincoln warned that mob rule could destroy the republic. Bad laws "should be repealed as soon as possible," he said, ' +
              '"still while they continue in force, for the sake of example, they should be religiously observed."',
            source: 'Lyceum Address, Jan. 27, 1838',
          },
          confucius: {
            answer: 'A',
            why:
              '"When the Way prevails in the land, show yourself; when it does not, stay hidden," Confucius said. ' +
              'To hold rank and wealth under a government without the Way is shameful. A person of virtue withdraws rather than lend it their name.',
            source: 'Analects 8.13 and 15.7',
          },
        },
      },
    ],
  },
  // ---- No. 16 ----
  {
    panel: [
      { id: 'bentham', seat: 'left' },
      { id: 'einstein', seat: 'back' },
      { id: 'franklin', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Patent',
        prompt:
          'A scientist discovers a process that could treat a deadly disease and make her very rich. Should she patent it?',
        options: [
          { k: 'A', text: "Hand it to society, so it is run to meet people's needs rather than to make a profit" },
          { k: 'B', text: 'No: give it away freely. We all enjoy the inventions of others, so we should gladly share our own' },
          { k: 'C', text: 'Yes: a patent for a limited time rewards the inventor, and costs the public nothing it already had' },
        ],
        rulings: {
          bentham: {
            answer: 'C',
            why:
              "Bentham defended patents as the fairest reward for invention. An exclusive right for a limited time takes nothing the public already had, and the reward matches the invention's usefulness exactly, since a useless invention earns nothing.",
            source: 'A Manual of Political Economy (written 1793–95)',
          },
          einstein: {
            answer: 'A',
            why:
              'In "Why Socialism?" Einstein argued that production for profit breeds waste and insecurity, and that the means of production should be "owned by society itself" and "utilized in a planned fashion" to meet people\'s needs. He added that such planning must protect individual freedom.',
            source: '"Why Socialism?", Monthly Review, May 1949',
          },
          franklin: {
            answer: 'B',
            why:
              'Franklin invented the lightning rod, bifocals and an efficient wood stove, and patented none of them. Offered a patent on his stove, he turned it down: "as we enjoy great advantages from the inventions of others, we should be glad of an opportunity to serve others by any invention of ours; and this we should do freely and generously."',
            source: 'Autobiography (written 1771–90)',
          },
        },
      },
      {
        title: 'The Science Fund',
        prompt:
          'Your government has money to spend on science. How should it decide what to fund?',
        options: [
          { k: 'A', text: 'Fund pure research, even with no use in sight: the greatest uses are the ones nobody predicted' },
          { k: 'B', text: "Fund the research most likely to produce useful results that make people's lives happier" },
          { k: 'C', text: 'Free gifted people from pressure: give them secure, simple jobs and time to think, not targets' },
        ],
        rulings: {
          bentham: {
            answer: 'B',
            why:
              'Bentham judged everything by its usefulness: the greatest happiness of the greatest number. His plan for a new school, which he called Chrestomathia ("useful learning"), put chemistry, mechanics and practical science ahead of Latin and Greek.',
            source: 'Chrestomathia (1816)',
          },
          einstein: {
            answer: 'C',
            why:
              'In a 1933 speech, Einstein suggested that young scientists be given simple jobs, such as keeping a lighthouse, that would leave them free to think. Pressure to produce results, he believed, crushes original ideas; his own greatest work was done in a quiet job at a patent office.',
            source: 'Speech at the Royal Albert Hall, London, Oct. 3, 1933',
          },
          franklin: {
            answer: 'A',
            why:
              'In Paris in 1783 Franklin watched one of the first balloon flights. Asked what use it could possibly be, he is said to have replied: "What is the use of a newborn baby?" He spent much of his life on experiments with no use in sight, from electricity to ocean currents, and founded America\'s first learned society to share such knowledge.',
            source: 'Letters to Joseph Banks on the balloon flights (1783); American Philosophical Society (founded 1743)',
          },
        },
      },
      {
        title: 'The Last War',
        prompt:
          'A terrible war has just ended, and new weapons could make the next one far worse. What is the best way to keep the peace?',
        options: [
          { k: 'A', text: 'An international court for disputes, no more secret treaties, and armies cut back by agreement' },
          { k: 'B', text: 'A world government, with the power to settle disputes and control the deadliest weapons' },
          { k: 'C', text: 'Protect science and learning from war, and let them bind nations together' },
        ],
        rulings: {
          bentham: {
            answer: 'A',
            why:
              'Bentham proposed a common court to judge quarrels between nations, a treaty limiting armies and navies, freedom for colonies, and an end to secret diplomacy, which he thought bred war: "secrecy in the operations of the foreign department ought not to be endured."',
            source: 'A Plan for an Universal and Perpetual Peace (written 1786–89)',
          },
          einstein: {
            answer: 'B',
            why:
              'After Hiroshima, Einstein argued that the only protection against atomic war was a world government with power over military force. "The secret of the bomb should be committed to a world government," he wrote, and nations must give up part of their sovereignty to it.',
            source: '"Atomic War or Peace," The Atlantic, Nov. 1945',
          },
          franklin: {
            answer: 'C',
            why:
              'In 1779, with America and Britain at war, Franklin asked American warships to leave Captain Cook\'s ships of exploration alone and to treat their crews "as common friends to mankind," since their discoveries would benefit everyone. "There never was a good war or a bad peace," he wrote when the Revolution ended.',
            source: 'Passport for Captain Cook, Mar. 10, 1779; letter to Josiah Quincy, Sept. 11, 1783',
          },
        },
      },
    ],
  },
  // ---- No. 17 ----
  {
    panel: [
      { id: 'marx', seat: 'left' },
      { id: 'nietzsche', seat: 'back' },
      { id: 'tolstoy', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Fortune',
        prompt:
          'A billionaire has decided to give away her whole fortune and asks for advice. What should she do with it?',
        options: [
          { k: 'A', text: 'Charity won\'t end poverty. Back the movement to change who owns the factories and the land' },
          { k: 'B', text: 'Give it to those in need, then live simply and work with your own hands' },
          { k: 'C', text: 'Back the rare, exceptional few, the artists and thinkers who lift humanity higher' },
        ],
        rulings: {
          marx: {
            answer: 'A',
            why:
              'Marx mocked the "philanthropists" and "organisers of charity" who wanted to relieve poverty without changing who owns the means of production. ' +
              'At best, he wrote, their reforms make capitalism a little cheaper and simpler to run.',
            source: 'The Communist Manifesto (1848), Part III',
          },
          nietzsche: {
            answer: 'C',
            why:
              '"Mankind must work continually at the production of individual great human beings — this and nothing else is its task," Nietzsche wrote. ' +
              'A life is best spent for the good of the rarest and most valuable specimens, not the average.',
            source: 'Schopenhauer as Educator (1874), section 6',
          },
          tolstoy: {
            answer: 'B',
            why:
              'Tolstoy visited the slums of Moscow and concluded that giving money was not enough, since the rich live off the labor of the poor. ' +
              '"I sit on a man\'s back, choking him and making him carry me, and yet assure myself and others that I am very sorry for him" — and will do anything for him except get off his back.',
            source: 'What Then Must We Do? (1886)',
          },
        },
      },
      {
        title: 'The Lessons',
        prompt:
          'Your country is writing a new course on morals for every school. What should it teach children above all?',
        options: [
          { k: 'A', text: 'Be proud and strong: create your own values instead of following the herd' },
          { k: 'B', text: 'Question where morals come from: the ruling ideas of every age serve the ruling class' },
          { k: 'C', text: 'Love your enemies, never repay evil with violence, and live simply' },
        ],
        rulings: {
          marx: {
            answer: 'B',
            why:
              '"The ideas of the ruling class are in every epoch the ruling ideas," Marx wrote. Morality, religion and law are not timeless truths: ' +
              'they reflect the interests of whoever owns the means of production, and the first step is to see whose interests they serve.',
            source: 'The German Ideology (1846)',
          },
          nietzsche: {
            answer: 'A',
            why:
              'Nietzsche argued that the morality of humility and pity grew out of the resentment of the weak toward the strong. ' +
              'He urged people to create their own values instead: "What does your conscience say? You shall become the person you are."',
            source: 'On the Genealogy of Morals (1887); The Gay Science (1882), section 270',
          },
          tolstoy: {
            answer: 'C',
            why:
              'Tolstoy read the Sermon on the Mount as plain commands: do not be angry, swear no oaths, love your enemies, and do not resist evil with force. ' +
              'He believed anyone could live by them, and he opened a school for peasant children on his own estate.',
            source: 'The Kingdom of God Is Within You (1894)',
          },
        },
      },
      {
        title: 'The Wages',
        prompt:
          'A reform movement wants every worker paid exactly the same, whatever the job. What should the country do?',
        options: [
          { k: 'A', text: 'Money isn\'t the real problem: the rich must stop living off others\' work and do their own' },
          { k: 'B', text: 'Reject it. People are not equal, and a society that pretends they are drags everyone down' },
          { k: 'C', text: 'Go further: once there is plenty, take from each according to ability and give to each according to need' },
        ],
        rulings: {
          marx: {
            answer: 'C',
            why:
              'Marx thought equal pay was still a "bourgeois" idea, since people have different needs. In a mature communist society, he wrote, the rule would be: ' +
              '"From each according to his ability, to each according to his needs!"',
            source: 'Critique of the Gotha Programme (1875)',
          },
          nietzsche: {
            answer: 'B',
            why:
              'Nietzsche saw the demand for equality as the revenge of the weak, preached by "tarantulas." "Men are not equal," his Zarathustra says, ' +
              'and every higher culture has depended on an order of rank.',
            source: 'Thus Spoke Zarathustra (1883–85), "On the Tarantulas"; Beyond Good and Evil (1886), section 257',
          },
          tolstoy: {
            answer: 'A',
            why:
              'Tolstoy saw money as a way for the rich to command other people\'s work. He made his own boots and plowed alongside peasants, ' +
              'and argued that the rich must stop consuming the labor of others before there is any point in talking about fair pay.',
            source: 'What Then Must We Do? (1886)',
          },
        },
      },
    ],
  },
  // ---- No. 18 ----
  {
    panel: [
      { id: 'malthus', seat: 'left' },
      { id: 'singer', seat: 'back' },
      { id: 'borlaug', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Deadline',
        prompt:
          'Scientists warn that the planet is heating dangerously and emissions must fall fast. Cutting them quickly would be costly and slow economic growth. What should the world do?',
        options: [
          { k: 'A', text: 'Keep growing and invent the way out: poor nations need power, fertilizer and tractors, and science will solve the rest' },
          { k: 'B', text: 'Go to the root: as long as population keeps rising, every gain is eaten up. Encourage smaller families' },
          { k: 'C', text: 'Treat it as an emergency: cut emissions fast, starting with the richest, even if growth slows' },
        ],
        rulings: {
          malthus: {
            answer: 'B',
            why:
              'Malthus held that population, when unchecked, can double every 25 years, outrunning the earth\'s ability to sustain it, so any gain is soon swallowed by more people. The only humane remedy, he argued, was "moral restraint": marrying later and having fewer children.',
            source: 'An Essay on the Principle of Population, 2nd ed. (1803)',
          },
          borlaug: {
            answer: 'A',
            why:
              'Borlaug had little patience for Western activists who opposed fertilizer and modern farming. If they lived "just one month amid the misery of the developing world," he said, "they\'d be crying out for tractors and fertilizer and irrigation canals." He trusted science and growth to solve the problems growth creates.',
            source: 'Interview in The Atlantic, "Forgotten Benefactor of Humanity," Jan. 1997',
          },
          singer: {
            answer: 'C',
            why:
              'Singer argues that the atmosphere is a shared resource that rich countries have used far beyond their fair share. He proposed giving every person on Earth an equal share of the emissions the planet can safely absorb, which would mean rich nations cutting deeply and fast, even at a cost to their growth.',
            source: 'One World: The Ethics of Globalization (2002), ch. 2',
          },
        },
      },
      {
        title: 'The Hungry Region',
        prompt:
          "A poor region's population is growing fast, and its farms can no longer feed everyone. What is the best way to keep people fed?",
        options: [
          { k: 'A', text: 'Change what we eat and how we farm: far less meat, so much less land is needed and nature is spared' },
          { k: 'B', text: 'Plant new high-yield seeds with fertilizer and irrigation, and double the harvest' },
          { k: 'C', text: 'Bigger harvests only buy time: unless families have fewer children, hunger will return' },
        ],
        rulings: {
          malthus: {
            answer: 'C',
            why:
              'Malthus argued that every increase in food soon leads to more people, until the population again presses against the limit: "The power of population is indefinitely greater than the power in the earth to produce subsistence for man."',
            source: 'An Essay on the Principle of Population (1798), ch. 1',
          },
          borlaug: {
            answer: 'B',
            why:
              'In the 1960s, with famine expected in South Asia, Borlaug shipped his short, high-yield wheat to India and Pakistan and pushed for fertilizer and irrigation to go with it. Within a few years both countries\' wheat harvests had nearly doubled. Even so, he warned that the "population monster" could undo the gains.',
            source: 'Nobel lecture, "The Green Revolution, Peace, and Humanity," Dec. 11, 1970',
          },
          singer: {
            answer: 'A',
            why:
              'Singer has argued since the 1970s that raising animals for meat wastes most of the food value of the grain they eat. Eating plants instead would free enough grain to feed far more people, and spare billions of animals great suffering.',
            source: 'Animal Liberation (1975), ch. 4',
          },
        },
      },
      {
        title: 'The Aid',
        prompt:
          'A rich country could send food and money every year to a poor country hit by droughts and floods. What should it do?',
        options: [
          { k: 'A', text: "Be careful: aid that doesn't fix the causes only lets more people be born into the next famine" },
          { k: 'B', text: 'Send food now, but above all share the seeds and science so they can grow their own' },
          { k: 'C', text: 'Give as much as it takes, year after year. Letting people starve when you could stop it is wrong, not just ungenerous' },
        ],
        rulings: {
          malthus: {
            answer: 'A',
            why:
              'Malthus opposed England\'s Poor Laws, which gave relief to the needy. Relief, he argued, raised food prices and encouraged larger families without growing any more food, so the laws "may be said therefore in some measure to create the poor which they maintain."',
            source: 'An Essay on the Principle of Population (1798), ch. 5',
          },
          borlaug: {
            answer: 'B',
            why:
              'Borlaug believed lasting help meant helping countries feed themselves. He trained young scientists from dozens of countries, and in his seventies began a long campaign to bring high-yield farming to small farmers in Africa.',
            source: 'Nobel lecture, Dec. 11, 1970; Sasakawa Africa Association, from 1986',
          },
          singer: {
            answer: 'C',
            why:
              'Writing during the 1971 famine in Bengal, Singer argued: "if it is in our power to prevent something bad from happening, without thereby sacrificing anything of comparable moral importance, we ought, morally, to do it." Distance doesn\'t matter, he said, and giving to famine relief is a duty, not charity.',
            source: '"Famine, Affluence, and Morality" (1972)',
          },
        },
      },
    ],
  },
  // ---- No. 19 ----
  {
    panel: [
      { id: 'churchill', seat: 'left' },
      { id: 'suntzu', seat: 'back' },
      { id: 'ashoka', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Border Grab',
        prompt:
          'A neighboring country has seized a strip of your land. Your army is stronger than theirs. What do you do?',
        options: [
          { k: 'A', text: 'Win without a battle: wreck their plans and break up their alliances until they have to back down' },
          { k: 'B', text: 'Forgive what can be forgiven and offer friendship, while letting them know you still have the strength to punish' },
          { k: 'C', text: 'Stand firm and be ready to fight. Giving way to an aggressor only invites the next demand' },
        ],
        rulings: {
          churchill: {
            answer: 'C',
            why:
              'When Britain and France let Hitler take part of Czechoslovakia at Munich in 1938, Churchill told Parliament: "We have sustained a total and unmitigated defeat." ' +
              'Every concession to an aggressor, he warned, only fed the next demand; peace would come from strength and the will to use it.',
            source: 'Speech in the House of Commons on the Munich Agreement, Oct. 5, 1938',
          },
          suntzu: {
            answer: 'A',
            why:
              '"Supreme excellence consists in breaking the enemy\'s resistance without fighting," Sun Tzu wrote. ' +
              'The best general attacks the enemy\'s plans, and next his alliances. Fighting his army in the field comes after that, and besieging walled cities is worst of all.',
            source: 'The Art of War, ch. 3, "Attack by Stratagem"',
          },
          ashoka: {
            answer: 'B',
            why:
              'After his conquest of Kalinga, Ashoka had his remorse carved in stone. He declared that he would forgive wrongdoers as far as they could be forgiven, and that the best conquest is won by dhamma (righteousness), not by arms. ' +
              'But in the same edict he reminded the forest peoples on his borders that, for all his remorse, he still had the power to punish.',
            source: 'Rock Edict XIII (c. 256 BCE)',
          },
        },
      },
      {
        title: 'The Spy Budget',
        prompt:
          'Your government can greatly expand its intelligence service. Where should the effort go?',
        options: [
          { k: 'A', text: 'Turn it toward your own people\'s needs: have officials bring you their problems at any hour' },
          { k: 'B', text: 'Put your best minds to breaking the enemy\'s codes, and give them everything they ask for' },
          { k: 'C', text: 'Pay generously for agents inside the enemy\'s camp. Nothing in war is cheaper than good information' },
        ],
        rulings: {
          churchill: {
            answer: 'B',
            why:
              'When the codebreakers at Bletchley Park wrote to Churchill in 1941 that they were short of staff, he ordered: "Make sure they have all they want on extreme priority and report to me that this has been done." ' +
              'He headed the note "Action this day." Their work reading German codes helped win the war.',
            source: 'Minute to General Ismay, Oct. 21, 1941',
          },
          suntzu: {
            answer: 'C',
            why:
              'Sun Tzu\'s last chapter is about spies. War costs a fortune every day, so a ruler who stays ignorant of the enemy because he grudges "a hundred ounces of silver" for spies shows "the height of inhumanity." ' +
              'Foreknowledge, he wrote, can\'t come from spirits; it must come from people.',
            source: 'The Art of War, ch. 13, "The Use of Spies"',
          },
          ashoka: {
            answer: 'A',
            why:
              'Ashoka ordered that his reporters bring him news of the people\'s affairs at all times, whether he was eating, in his private rooms or in his garden, so that he could deal with it at once. ' +
              'Working for the welfare of the whole world, he wrote, was his duty, and he was never satisfied with how much he had done.',
            source: 'Rock Edict VI (c. 256 BCE)',
          },
        },
      },
      {
        title: 'The Bad News',
        prompt:
          'Your country is at war, and the fighting has gone badly. Many soldiers have died. What should the people be told?',
        options: [
          { k: 'A', text: 'The hard truth, plainly. Then ask them for the courage to see it through' },
          { k: 'B', text: 'As little as possible, even within the army. In war, secrecy and deception win battles' },
          { k: 'C', text: 'Admit openly how much suffering the war has caused, and your own regret for it' },
        ],
        rulings: {
          churchill: {
            answer: 'A',
            why:
              'Taking office in May 1940 as France was falling, Churchill told Parliament: "I have nothing to offer but blood, toil, tears and sweat." ' +
              'After the rescue at Dunkirk he warned that "wars are not won by evacuations." He trusted people to bear the truth, and asked them to fight on.',
            source: 'Speeches in the House of Commons, May 13 and June 4, 1940',
          },
          suntzu: {
            answer: 'B',
            why:
              '"All warfare is based on deception," Sun Tzu wrote, and a general "must be able to mystify his officers and men by false reports and appearances, and thus keep them in total ignorance." ' +
              'What your own side doesn\'t know, it can\'t give away.',
            source: 'The Art of War, ch. 1 and ch. 11',
          },
          ashoka: {
            answer: 'C',
            why:
              'Ashoka did what almost no conqueror has done: he had his own guilt carved on rocks across his empire. The killing and deportations in Kalinga, he wrote, were "a matter of profound sorrow and regret" to him. ' +
              'He had it inscribed so that his descendants would not seek new conquests.',
            source: 'Rock Edict XIII (c. 256 BCE)',
          },
        },
      },
    ],
  },
  // ---- No. 20 ----
  {
    panel: [
      { id: 'robespierre', seat: 'left' },
      { id: 'paine', seat: 'back' },
      { id: 'burke', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Deposed King',
        prompt:
          'A revolution has overthrown the king. He is in prison, and the new government must decide what to do with him.',
        options: [
          { k: 'A', text: 'Free him and restore him. A throne handed down by law can\'t be taken by a revolution' },
          { k: 'B', text: 'Spare his life and send him into exile abroad' },
          { k: 'C', text: 'Execute him. While he lives, the revolution is not safe' },
        ],
        rulings: {
          robespierre: {
            answer: 'C',
            why:
              '"Louis must die, because the country must live," Robespierre told the Convention. A trial was pointless, he argued: if Louis could be found innocent, the revolution itself would be guilty. ' +
              'The people had already judged him by rising up.',
            source: 'Speech to the National Convention, Dec. 3, 1792',
          },
          paine: {
            answer: 'B',
            why:
              'Paine, an elected member of France\'s Convention, spoke against killing Louis XVI. He proposed instead that Louis be banished to the United States, where he could see what free government looked like. ' +
              'He opposed the death penalty in general, and he was shouted down.',
            source: 'Speeches to the National Convention, Jan. 1793',
          },
          burke: {
            answer: 'A',
            why:
              'Burke denied that a people has any right to "cashier" its rulers because it dislikes them. A crown, like the laws, is an inheritance handed down through the generations, and the French king, however weak, was still the lawful king. ' +
              'He was horrified by the mob that dragged the royal family from Versailles, and later urged Europe to restore the French monarchy.',
            source: 'Reflections on the Revolution in France (1790)',
          },
        },
      },
      {
        title: 'The Price of Bread',
        prompt:
          'Many families are poor, and the price of bread keeps rising. What should the government do?',
        options: [
          { k: 'A', text: 'Food is a right. Stop merchants hoarding grain to push up prices, even if it means controlling the market' },
          { k: 'B', text: 'Leave the grain trade free. Helping the poor is a duty of charity, not a job for the state' },
          { k: 'C', text: 'Pay every citizen a sum of money at 21 and a pension from 50, funded by a tax on inheritances' },
        ],
        rulings: {
          robespierre: {
            answer: 'A',
            why:
              'The first of the rights of man, Robespierre told the Convention during a grain crisis, is "the right to exist." The food people need to stay alive belongs to society as a whole; only the surplus belongs to merchants. ' +
              'So the law may stop them hoarding grain to drive up its price.',
            source: 'Speech on subsistence to the National Convention, Dec. 2, 1792',
          },
          paine: {
            answer: 'C',
            why:
              'The earth was once "the common property of the human race," Paine argued, so landowners owe the community a rent for it. He proposed a national fund, paid for by a tax on inheritances, giving every citizen £15 at age 21 and £10 a year from age 50. ' +
              '"It is not charity but a right, not bounty but justice, that I am pleading for."',
            source: 'Agrarian Justice (1797)',
          },
          burke: {
            answer: 'B',
            why:
              'During the food shortage of 1795, Burke warned Prime Minister Pitt that the government must not fix prices or wages. Meddling with "the laws of commerce, which are the laws of nature, and consequently the laws of God" would only make scarcity worse. ' +
              'Relieving the poor was a real duty, he wrote, but a Christian duty of charity.',
            source: 'Thoughts and Details on Scarcity (written 1795)',
          },
        },
      },
      {
        title: 'The Revolution Next Door',
        prompt:
          'A revolution has broken out in a neighboring country, and it is calling on other peoples to rise up too. What should your country do?',
        options: [
          { k: 'A', text: 'Welcome it, and support the cause of liberty wherever it rises' },
          { k: 'B', text: 'Join with other nations to defeat it before its ideas spread' },
          { k: 'C', text: 'Don\'t send armies either way. Nobody loves armed missionaries: each people must win its own freedom' },
        ],
        rulings: {
          robespierre: {
            answer: 'C',
            why:
              'When France\'s leaders wanted war in 1792 to carry the revolution abroad, Robespierre opposed them: "No one loves armed missionaries." ' +
              'Foreign peoples would see French soldiers as invaders, not liberators, and war would hand power to ambitious generals.',
            source: 'Speech to the Jacobin Club, Jan. 2, 1792',
          },
          paine: {
            answer: 'A',
            why:
              'Paine had already helped one revolution, in America, and he crossed to France to join another. "The cause of America is in a great measure the cause of all mankind," he had written. ' +
              'In Rights of Man he predicted that revolutions would spread across Europe and sweep away its monarchies.',
            source: 'Common Sense (1776) and Rights of Man (1791–92)',
          },
          burke: {
            answer: 'B',
            why:
              'Burke saw revolutionary France as an "armed doctrine" that would spread unless it was defeated. ' +
              'He urged Britain and its allies to fight on until the regime fell, and opposed making any peace with it.',
            source: 'Letters on a Regicide Peace (1796–97)',
          },
        },
      },
    ],
  },
  // ---- No. 21 ----
  {
    panel: [
      { id: 'franklin', seat: 'left' },
      { id: 'napoleon', seat: 'back' },
      { id: 'rousseau', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Assembly',
        prompt:
          'Your new republic must decide how its laws will be made. What is the best way?',
        options: [
          { k: 'A', text: 'The citizens must vote on the laws themselves; a people that hands lawmaking to representatives is no longer free' },
          { k: 'B', text: 'A strong leader and his experts draft the laws, and the people approve the big changes by national vote' },
          { k: 'C', text: 'One elected assembly of ordinary citizens, with no second chamber for the rich and well-born' },
        ],
        rulings: {
          franklin: {
            answer: 'C',
            why:
              'Franklin championed Pennsylvania\'s single-chamber legislature and opposed an upper house to protect the property of the rich. ' +
              'Two chambers pulling against each other, he wrote, are like a snake with two heads that meets a twig: one head goes left, the other right, and before they settle it the snake dies of thirst.',
            source: 'Queries and Remarks respecting Alterations in the Constitution of Pennsylvania (1789)',
          },
          napoleon: {
            answer: 'B',
            why:
              'Under the constitution written after Napoleon\'s coup, laws were drafted by a Council of State of experts he appointed, while the elected bodies had little power. ' +
              'He put each big change, from his rule as First Consul to his crowning as emperor, to a national vote, and won each by huge margins in votes that were not secret.',
            source: 'Constitution of the Year VIII (1799); the plebiscites of 1800, 1802 and 1804',
          },
          rousseau: {
            answer: 'A',
            why:
              'Sovereignty belongs to all the citizens together, Rousseau argued, and cannot be handed to anyone. "The moment a people gives itself representatives, it is no longer free." ' +
              'The English think they are free, he scoffed, but they are free only while electing members of Parliament.',
            source: 'The Social Contract (1762), Book III, ch. 15',
          },
        },
      },
      {
        title: 'The Church',
        prompt:
          'Your new republic must decide how it will treat religion. Most people belong to one old church, and many others to smaller ones. What should the government do?',
        options: [
          { k: 'A', text: 'Stay out of it. A good religion supports itself; if it needs the government\'s help, that is a bad sign' },
          { k: 'B', text: 'Set a simple civic creed every citizen must accept, and banish anyone who will not' },
          { k: 'C', text: 'Make a deal with the main church: the state pays the clergy and approves the bishops, and the church supports the state' },
        ],
        rulings: {
          franklin: {
            answer: 'A',
            why:
              '"When a Religion is good, I conceive that it will support itself," Franklin wrote; when it must call on the government for help, "it is a sign, I apprehend, of its being a bad one." ' +
              'He gave money to the building funds of many Philadelphia congregations of different faiths.',
            source: 'Letter to Richard Price, Oct. 9, 1780',
          },
          napoleon: {
            answer: 'C',
            why:
              'After a decade in which the Revolution had persecuted the church, Napoleon signed a Concordat with the Pope. The state would pay the clergy and name the bishops, and priests would swear loyalty to the government. ' +
              'Religion, he believed, was essential to social order.',
            source: 'Concordat of 1801',
          },
          rousseau: {
            answer: 'B',
            why:
              'Rousseau proposed a "civil religion" with a few simple articles: God exists, the good will be rewarded and the wicked punished, and the social contract and the laws are sacred. ' +
              'Other faiths should be tolerated if they tolerate others, but anyone who rejected the civic creed could be banished, and anyone who professed it and then acted against it could be put to death.',
            source: 'The Social Contract (1762), Book IV, ch. 8',
          },
        },
      },
      {
        title: 'The Luxuries',
        prompt:
          'Your country is getting richer. Fine clothes, theaters and imported luxuries are spreading, and some say they are corrupting the people. What should the government do?',
        options: [
          { k: 'A', text: 'Use it: hold splendid ceremonies and order fine goods from home workshops to build the nation\'s industries' },
          { k: 'B', text: 'Leave it alone: the hope of one day enjoying luxuries makes people work harder' },
          { k: 'C', text: 'Discourage it: luxury breeds vanity and inequality. Replace the theaters with open-air festivals for all' },
        ],
        rulings: {
          franklin: {
            answer: 'B',
            why:
              'Franklin preached thrift, but he did not want luxury banned. "Is not the hope of one day being able to purchase and enjoy luxuries a great spur to labour and industry?" he asked. ' +
              'A country can afford some luxury, he argued, as long as most of its people produce more than they consume.',
            source: 'Letter to Benjamin Vaughan, July 26, 1784',
          },
          napoleon: {
            answer: 'A',
            why:
              'Napoleon revived a lavish court and ordered huge quantities of silk for his palaces from the struggling workshops of Lyon, ' +
              'deliberately using imperial spending to rebuild France\'s luxury industries after the Revolution.',
            source: 'Imperial furnishing orders to the silk works of Lyon, from 1802',
          },
          rousseau: {
            answer: 'C',
            why:
              'Rousseau argued that the arts and luxuries of rich societies breed vanity, idleness and inequality. When a theater was proposed for his native Geneva, he objected, ' +
              'urging instead open-air public festivals where the people themselves are the show.',
            source: 'Letter to d\'Alembert on the Theatre (1758)',
          },
        },
      },
    ],
  },
  // ---- No. 22 ----
  {
    panel: [
      { id: 'nehru', seat: 'left' },
      { id: 'lky', seat: 'back' },
      { id: 'mill', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The First Vote',
        prompt:
          'Your newly independent country is poor and divided, and most adults cannot read. Should everyone get the vote right away?',
        options: [
          { k: 'A', text: 'Yes. Every adult votes from the start, reading or not. The poor must have their say' },
          { k: 'B', text: 'Hold elections, but rule firmly. A poor country needs discipline more than democracy' },
          { k: 'C', text: 'Not yet. Give everyone free schooling, and let people vote once they can read, write and do sums' },
        ],
        rulings: {
          nehru: {
            answer: 'A',
            why:
              "India's first general election, in 1951–52, gave the vote to every adult at a time when most Indians could not read; parties were given picture symbols on the ballot. Nehru believed democracy was the only way to hold such a varied country together, and he campaigned across India to make it work.",
            source: "His speeches, and India's first general election (1951–52)",
          },
          lky: {
            answer: 'B',
            why:
              '"I believe what a country needs to develop is discipline more than democracy," Lee told an audience in Manila. "The exuberance of democracy leads to undisciplined and disorderly conditions which are inimical to development."',
            source: 'Speech in Manila, Nov. 18, 1992',
          },
          mill: {
            answer: 'C',
            why:
              'Mill was a great champion of democracy, including votes for women, but he set a condition: "I regard it as wholly inadmissible that any person should participate in the suffrage without being able to read, write, and... perform the common operations of arithmetic." Society, he added, owed everyone the free schooling to get there. He also proposed extra votes for the better educated.',
            source: 'Considerations on Representative Government (1861), ch. 8',
          },
        },
      },
      {
        title: 'Many Faiths',
        prompt:
          'Your country is home to several religions, and riots between them have killed hundreds within living memory. Preachers on every side draw huge crowds. What should the law say?',
        options: [
          { k: 'A', text: 'Let every faith preach and argue freely. Punish only speech that directly incites violence on the spot' },
          { k: 'B', text: 'The state belongs to no religion. Protect every faith equally, and spread a scientific way of thinking' },
          { k: 'C', text: 'Keep religion out of politics by law. Preachers who stir up hatred or meddle in politics can be stopped' },
        ],
        rulings: {
          mill: {
            answer: 'A',
            why:
              'Mill defended "the fullest liberty of professing and discussing" any doctrine, however offensive. The line comes only at direct incitement: the opinion that corn dealers starve the poor may be printed in a newspaper, he wrote, but not shouted at an angry mob outside a corn dealer\'s house.',
            source: 'On Liberty (1859), ch. 2 and 3',
          },
          nehru: {
            answer: 'B',
            why:
              'Nehru had seen the religious massacres of Partition firsthand. He insisted that India be a secular state, favoring no faith and protecting all of them, and he urged Indians to develop a "scientific temper," believing that superstition and communal hatred thrive where reason is weak.',
            source: 'The Discovery of India (1946); his speeches on secularism',
          },
          lky: {
            answer: 'C',
            why:
              "Singapore had seen deadly race riots in 1964 and 1969. Lee's government passed the Maintenance of Religious Harmony Act, which lets the government order religious leaders to stop if they stir up hostility between faiths or use religion for political causes. Racial and religious peace, Lee warned, could never be taken for granted.",
            source: 'Maintenance of Religious Harmony Act (1990); From Third World to First (2000)',
          },
        },
      },
      {
        title: 'The Common Tongue',
        prompt:
          "Your new nation's people speak a dozen languages. Schools, courts and government offices have to choose. What should the rule be?",
        options: [
          { k: 'A', text: 'Use a neutral world language as the common tongue, and teach every child their own mother tongue too' },
          { k: 'B', text: 'Free government needs a shared language and fellow-feeling. Where peoples have neither, they may be better off governing themselves apart' },
          { k: 'C', text: 'Choose one native language for the nation, but keep the old common language for as long as any region wants it' },
        ],
        rulings: {
          lky: {
            answer: 'A',
            why:
              'Lee made English Singapore\'s common working language because it gave no ethnic group an advantage and connected the island to world trade. But every child also had to study a "mother tongue," Mandarin, Malay or Tamil, so they kept their roots. He called bilingualism his lifelong challenge.',
            source: "My Lifelong Challenge: Singapore's Bilingual Journey (2012)",
          },
          mill: {
            answer: 'B',
            why:
              'Mill wrote that free institutions are "next to impossible in a country made up of different nationalities," especially when they "read and speak different languages," because no united public opinion can form. In general, he concluded, the borders of governments should match those of nationalities.',
            source: 'Considerations on Representative Government (1861), ch. 16',
          },
          nehru: {
            answer: 'C',
            why:
              "India's constitution named Hindi the official language, with English to be phased out. When non-Hindi states protested, Nehru promised in 1959 that English would remain an additional, associate language for as long as people needed it, and that the non-Hindi speakers, not the Hindi speakers, would decide when.",
            source: 'Speech in the Lok Sabha, Aug. 7, 1959; Official Languages Act (1963)',
          },
        },
      },
    ],
  },
  // ---- No. 23 ----
  {
    // No. 30: three teachers whose followers changed the world, and the philosopher who argued with both of them.
    panel: [
      { id: 'buddha', seat: 'left' },
      { id: 'jesus', seat: 'back' },
      { id: 'nietzsche', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Insult',
        prompt:
          'You are walking through the market when a man blocks your path and screams insults at you in front of the whole town. Everyone turns to see what you will do.',
        options: [
          { k: 'A', text: 'Love him. If he strikes you on one cheek, offer him the other, and pray for him tonight' },
          { k: 'B', text: 'Refuse the gift. An insult you don\'t accept stays with the one who brought it' },
          { k: 'C', text: 'Don\'t shame him by being saintly. A small revenge is more human than none at all' },
        ],
        rulings: {
          buddha: {
            answer: 'B',
            why:
              'When an angry Brahmin hurled abuse at him, the Buddha asked: if you serve food to guests and they don\'t eat it, whose food is it? "It\'s yours," the man admitted. In the same way, said the Buddha, I don\'t accept your abuse, so it all remains with you.',
            source: 'Akkosa Sutta, Samyutta Nikaya 7.2',
          },
          jesus: {
            answer: 'A',
            why:
              '"If anyone slaps you on the right cheek, turn to them the other cheek also," Jesus taught, and: "Love your enemies and pray for those who persecute you." Answering hate with love, he said, is what makes people children of a Father who sends rain on the just and the unjust alike.',
            source: 'The Sermon on the Mount, Matthew 5:38–45',
          },
          nietzsche: {
            answer: 'C',
            why:
              'Nietzsche\'s Zarathustra warns against repaying an enemy\'s evil with good, "for that would put him to shame." Better to show him he did you some good, or to get angry openly. "A small revenge is more human than no revenge at all." Meek forgiveness, Nietzsche suspected, often hides resentment.',
            source: 'Thus Spoke Zarathustra, "On the Adder\'s Bite" (1883)',
          },
        },
      },
      {
        title: 'The Grieving Mother',
        prompt:
          'A young mother arrives at your door carrying the body of her little son. She has gone from house to house begging for a medicine to bring him back. Now she begs you.',
        options: [
          { k: 'A', text: 'Teach her to say yes even to this: to love her fate, every moment of it, and to want it all again' },
          { k: 'B', text: 'Let your heart break with hers. Tell her not to weep, because death does not have the last word' },
          { k: 'C', text: 'Send her for a mustard seed from any house where no one has ever died. She will find none, and understand' },
        ],
        rulings: {
          buddha: {
            answer: 'C',
            why:
              'When Kisa Gotami brought her dead child to the Buddha, he asked her for a mustard seed from a house where no one had died. Door after door, every family had lost someone. She understood that death comes to all, buried her son, and became a nun.',
            source: 'The story of Kisa Gotami, in the commentaries on the Therigatha and Dhammapada',
          },
          jesus: {
            answer: 'B',
            why:
              'Near the town of Nain, Jesus met a widow following her only son\'s coffin. "His heart went out to her and he said, \'Don\'t cry,\'" and he raised the boy to life. At his friend Lazarus\'s tomb, "Jesus wept," then said: "I am the resurrection and the life."',
            source: 'Luke 7:11–15 and John 11:25–35',
          },
          nietzsche: {
            answer: 'A',
            why:
              '"Amor fati," love of fate, was Nietzsche\'s formula for greatness: "not merely to bear what is necessary, but to love it." He imagined a demon offering to make you relive your life, every pain included, forever, and asked whether you could answer: never have I heard anything more divine.',
            source: 'The Gay Science, sections 276 and 341 (1882), and Ecce Homo (1888)',
          },
        },
      },
      {
        title: 'The Betrayal',
        prompt:
          'One of your closest followers is about to turn against you. He has been seen meeting your enemies, and tonight he will sit at your table for supper.',
        options: [
          { k: 'A', text: 'Meet his hatred with goodwill. Hatred has never once been ended by more hatred' },
          { k: 'B', text: 'Let him go. A teacher is badly repaid by students who stay students forever' },
          { k: 'C', text: 'Share your bread with him, wash his feet, and tell him: what you are going to do, do quickly' },
        ],
        rulings: {
          buddha: {
            answer: 'A',
            why:
              'The Buddha\'s cousin Devadatta tried to split his order and even to kill him, sending a maddened elephant down his path. The Buddha calmed the elephant with loving-kindness and never retaliated. "Hatred is never appeased by hatred in this world," he taught. "By non-hatred alone is hatred appeased."',
            source: 'Dhammapada, verse 5, and the story of Devadatta in the Vinaya (Cullavagga VII)',
          },
          jesus: {
            answer: 'C',
            why:
              'At his last supper, knowing Judas would betray him, Jesus washed his disciples\' feet, Judas\'s included. Then he handed Judas a piece of bread and said: "What you are about to do, do quickly." That night Judas led the guards to arrest him.',
            source: 'John 13:1–30',
          },
          nietzsche: {
            answer: 'B',
            why:
              '"One repays a teacher badly if one always remains nothing but a pupil," says Zarathustra, sending his disciples away. "Now I bid you lose me and find yourselves." For Nietzsche, followers who rebel are healthier than followers who merely believe.',
            source: 'Thus Spoke Zarathustra, "On the Gift-Giving Virtue" (1883)',
          },
        },
      },
    ],
  },
  // ---- No. 24 ----
  {
    panel: [
      { id: 'wilson', seat: 'left' },
      { id: 'troosevelt', seat: 'back' },
      { id: 'debs', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Leader',
        prompt:
          'Hard times have come, and people are looking for someone to lead them. What makes a leader worth following?',
        options: [
          { k: 'A', text: 'One who listens to the people, and puts into words what they are already thinking' },
          { k: 'B', text: 'One who stays one of the people, rising with them, never above them' },
          { k: 'C', text: 'One who dares to act and risks failure in the arena, not the critic on the sidelines' },
        ],
        rulings: {
          wilson: {
            answer: 'A',
            why:
              'Before he entered politics, Wilson was a professor who studied leadership. A true leader, he argued, doesn\'t impose his own vision but interprets the people\'s: "The ear of the leader must ring with the voices of the people." His power lies in putting their half-formed thoughts into words.',
            source: '"Leaders of Men," lecture (1890)',
          },
          debs: {
            answer: 'B',
            why:
              'In 1893 Debs gave up a secure post as an official of the locomotive firemen\'s union to found a union open to every railroad worker, skilled or not. Sentenced to prison in 1918, he told the court that years before he had "recognized my kinship with all living beings," and decided that he was "not one bit better than the meanest on earth."',
            source: 'Statement to the court, Sept. 18, 1918',
          },
          troosevelt: {
            answer: 'C',
            why:
              '"It is not the critic who counts," Roosevelt said in a famous 1910 speech in Paris. "The credit belongs to the man who is actually in the arena," who strives and errs, and who, if he fails, "at least fails while daring greatly."',
            source: '"Citizenship in a Republic," speech at the Sorbonne, Apr. 23, 1910',
          },
        },
      },
      {
        title: 'When to Fight',
        prompt:
          'A huge war is raging across the ocean. Neither side has attacked your country, but the outcome will shape the world for a century. When is it right for a nation to go to war?',
        options: [
          { k: 'A', text: "Whenever right is at stake, and be strong enough to win. A nation that won't fight for the right won't keep it" },
          { k: 'B', text: 'Only as a last resort, and only to win a just peace among equals, not a victory to gloat over' },
          { k: 'C', text: 'Never for wars like this one. Rulers declare them, and working people fight and die in them' },
        ],
        rulings: {
          troosevelt: {
            answer: 'A',
            why:
              'From 1914 Roosevelt attacked Wilson\'s neutrality as weakness. He demanded "preparedness," a much bigger army and navy, and after a German submarine sank the Lusitania, killing 128 Americans, he called for war. A nation that would not fight for the right, he believed, would not keep it.',
            source: 'Fear God and Take Your Own Part (1916)',
          },
          wilson: {
            answer: 'B',
            why:
              'Wilson kept America neutral for nearly three years, and in January 1917 he called for a "peace without victory," warning that a peace forced on the loser would rest "only as upon quicksand." When he finally asked Congress for war, he said its aim was that "the world must be made safe for democracy," not conquest.',
            source: '"Peace without Victory," speech to the Senate, Jan. 22, 1917; War Message, Apr. 2, 1917',
          },
          debs: {
            answer: 'C',
            why:
              '"The master class has always declared the wars; the subject class has always fought the battles," Debs told a crowd in 1918. For that speech he was sentenced to ten years in prison.',
            source: 'Speech at Canton, Ohio, June 16, 1918',
          },
        },
      },
      {
        title: 'Wartime Speech',
        prompt:
          'Your country is at war. Some people are making speeches against it and urging young men to resist the draft. Should that be a crime?',
        options: [
          { k: 'A', text: 'No. Jailing people for their speeches is exactly what freedom is meant to prevent' },
          { k: 'B', text: 'Disloyalty to the nation, yes. But criticizing the president must stay free: he is a servant, not a master' },
          { k: 'C', text: 'Yes. In wartime, disloyalty that undermines the war effort must be put down' },
        ],
        rulings: {
          wilson: {
            answer: 'C',
            why:
              'Wilson had already warned Congress that "creatures of passion, disloyalty, and anarchy must be crushed out." In wartime he signed the Espionage and Sedition Acts, under which about 2,000 people were prosecuted, Debs among them.',
            source: 'Annual Message to Congress, Dec. 7, 1915',
          },
          troosevelt: {
            answer: 'B',
            why:
              '"To announce that there must be no criticism of the President, or that we are to stand by the President, right or wrong, is not only unpatriotic and servile, but is morally treasonable to the American public," Roosevelt wrote in 1918. Yet he also demanded harsh treatment for anyone he thought disloyal to the country itself.',
            source: 'Editorial in the Kansas City Star, May 7, 1918',
          },
          debs: {
            answer: 'A',
            why:
              'Convicted for his antiwar speech, Debs told the court: "While there is a lower class, I am in it; while there is a criminal element, I am of it; while there is a soul in prison, I am not free." He ran for president from his cell in 1920 and won nearly a million votes.',
            source: 'Statement to the court, Sept. 18, 1918',
          },
        },
      },
    ],
  },
  // ---- No. 25 ----
  {
    // No. 32: the friendliest atheist in philosophy against the two great Christian writers of paradox.
    panel: [
      { id: 'kierkegaard', seat: 'left' },
      { id: 'oppy', seat: 'back' },
      { id: 'chesterton', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Big Debate',
        prompt:
          'You\'re invited to debate "Does God exist?" in a sold-out arena of 10,000 people, streamed live around the world. Do you go, and what will you try to do?',
        options: [
          { k: 'A', text: 'Go, but don\'t expect to win. No argument either way should persuade every reasonable person' },
          { k: 'B', text: 'Decline. Trying to prove that God exists is a kind of folly: faith is a leap, not a conclusion' },
          { k: 'C', text: 'Go and enjoy it. Show the crowd that a skeptic can lose everything except his reason' },
        ],
        rulings: {
          kierkegaard: {
            answer: 'B',
            why:
              '"If God does not exist it would of course be impossible to prove it," Kierkegaard wrote, "and if he does exist it would be folly to attempt it." Faith isn\'t the end of a proof but a passionate, risky leap made by a single person.',
            source: 'Philosophical Fragments, chapter 3 (1844)',
          },
          oppy: {
            answer: 'A',
            why:
              'Oppy\'s major book examines every famous argument for and against God and concludes that none is strong enough to change the mind of a reasonable person on the other side. Debates are still worth having, he thinks, to understand each other better, but nobody should expect a knockout.',
            source: 'Arguing about Gods (2006)',
          },
          chesterton: {
            answer: 'C',
            why:
              'Chesterton loved public debate with skeptics, and his most famous line turned their weapon around: "The madman is not the man who has lost his reason. The madman is the man who has lost everything except his reason." Pure logic, cut off from common sense, can argue itself into anything.',
            source: 'Orthodoxy, chapter 2 (1908)',
          },
        },
      },
      {
        title: 'The Miracle',
        prompt:
          'A video goes viral: at a small mountain shrine, a woman who has used a wheelchair for 20 years stands up and walks. Doctors confirm her records. Millions are asking what you think.',
        options: [
          { k: 'A', text: 'Take the witnesses seriously. Rejecting a miracle because of a theory, not the evidence, is dogma' },
          { k: 'B', text: 'Weigh it like any other claim. A natural explanation fits better with everything else we know' },
          { k: 'C', text: 'It doesn\'t matter either way. No amount of evidence could ever produce faith' },
        ],
        rulings: {
          kierkegaard: {
            answer: 'C',
            why:
              'Kierkegaard insisted that historical evidence can only ever give "an approximation," while faith is an infinite, personal passion. Even the people who saw Jesus with their own eyes, he argued, had no advantage: faith had to be chosen, not proven.',
            source: 'Philosophical Fragments (1844) and Concluding Unscientific Postscript (1846)',
          },
          oppy: {
            answer: 'B',
            why:
              'Oppy compares worldviews the way scientists compare theories: which explains the evidence with the fewest extra assumptions? He argues that naturalism, the view that nature is all there is, does at least as well as theism with less, so it should be preferred.',
            source: 'The Best Argument against God (2013)',
          },
          chesterton: {
            answer: 'A',
            why:
              '"The believers in miracles accept them (rightly or wrongly) because they have evidence for them," Chesterton wrote. "The disbelievers in miracles deny them (rightly or wrongly) because they have a doctrine against them." The open-minded one, he argued, is the believer.',
            source: 'Orthodoxy, chapter 9 (1908)',
          },
        },
      },
      {
        title: 'The Conversion',
        prompt:
          'Your best friend, an atheist all his life, calls you at midnight. He has just decided to become a Christian, and wants to know what you think.',
        options: [
          { k: 'A', text: 'Warn him: becoming a real Christian is the hardest thing there is. Joining a church is the easy part' },
          { k: 'B', text: 'Welcome him home. Once you stop pulling against the Church, you feel it pulling you in' },
          { k: 'C', text: 'Respect it. Thoughtful people disagree about God, and neither of you has to be irrational' },
        ],
        rulings: {
          kierkegaard: {
            answer: 'A',
            why:
              'In his final years Kierkegaard attacked the Danish church for making faith too comfortable: in "Christendom," everyone was a Christian by birth, so almost no one really was. To become a Christian meant imitating Christ, at great cost, as a single individual.',
            source: 'The Point of View for My Work as an Author (written 1848) and his attack on Christendom (1854–55)',
          },
          oppy: {
            answer: 'C',
            why:
              'Oppy argues that the evidence about God is such that reasonable, well-informed people can end up on either side. Disagreeing with your friend doesn\'t mean thinking him a fool; it means you weigh the same world differently.',
            source: 'Arguing about Gods (2006)',
          },
          chesterton: {
            answer: 'B',
            why:
              'Chesterton described his own conversion at 48 as a kind of homecoming: "It is impossible to be just to the Catholic Church. The moment men cease to pull against it they feel a tug towards it."',
            source: 'The Catholic Church and Conversion (1926)',
          },
        },
      },
    ],
  },
  // ---- No. 26 ----
  {
    panel: [
      { id: 'machiavelli', seat: 'left' },
      { id: 'obama', seat: 'back' },
      { id: 'tolstoy', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Just War',
        prompt:
          'A dictator is shelling his own cities and has vowed to hunt down protesters "house by house." Peaceful pressure has failed. Your country could stop him with air strikes. Should it?',
        options: [
          { k: 'A', text: 'Yes, as a last resort, with allies and by the rules of war. Sometimes force is not only necessary but right' },
          { k: 'B', text: 'Only if it serves your own country. A war is just when it is necessary, and not otherwise' },
          { k: 'C', text: 'No. Killing is wrong in every cause. Answer evil with refusal and love, never with bombs' },
        ],
        rulings: {
          obama: {
            answer: 'A',
            why:
              'Accepting the Nobel Peace Prize in 2009, Obama surprised his audience by defending just wars. He honored Gandhi and King, but said that "a non-violent movement could not have halted Hitler\'s armies," and that force can be justified on humanitarian grounds. In 2011 he joined allies in air strikes to stop Libya\'s dictator from attacking the city of Benghazi.',
            source: 'Nobel Peace Prize lecture, Dec. 10, 2009; Address on Libya, Mar. 28, 2011',
          },
          machiavelli: {
            answer: 'B',
            why:
              'Machiavelli judged wars by what they did for the state. "A war is just when it is necessary," he wrote, quoting the Roman historian Livy. A prince should think of little but war, but his test is always whether a war keeps and strengthens his own state.',
            source: 'The Prince (1532), ch. 14 and 26',
          },
          tolstoy: {
            answer: 'C',
            why:
              'Tolstoy argued that Jesus\' command "resist not evil" forbids all violence, war included, whatever the cause. Governments, he wrote, are organized violence. Gandhi read the book as a young lawyer in South Africa and said it overwhelmed him.',
            source: 'The Kingdom of God Is Within You (1894)',
          },
        },
      },
      {
        title: 'Faith and Power',
        prompt:
          "Your country is deeply religious, and many voters want their faith to guide the nation's laws. What role should religion play in politics?",
        options: [
          { k: 'A', text: 'Keep it far away. When a church joins hands with the state, it betrays its own teaching' },
          { k: 'B', text: 'Bring your faith into debates, but make your case in reasons that people of any faith, or none, can accept' },
          { k: 'C', text: 'Leaders should honor and promote religion, even if they doubt it, because it keeps the people loyal and united' },
        ],
        rulings: {
          tolstoy: {
            answer: 'A',
            why:
              'Tolstoy believed the official church had twisted Christ\'s teaching so that it could bless armies, courts and kings. In his essay "Church and State" he called their union a fraud on believers. The Russian Orthodox Church excommunicated him in 1901.',
            source: '"Church and State" (written 1879); The Kingdom of God Is Within You (1894)',
          },
          obama: {
            answer: 'B',
            why:
              'In a 2006 speech Obama urged fellow Democrats to stop treating faith as unwelcome in politics. But he added a rule: "Democracy demands that the religiously motivated translate their concerns into universal, rather than religion-specific, values." In a diverse nation, a law has to be argued in terms everyone can debate.',
            source: 'Keynote at the Call to Renewal conference, June 28, 2006',
          },
          machiavelli: {
            answer: 'C',
            why:
              'Machiavelli admired how Rome\'s rulers used religion to keep soldiers brave and citizens obedient. Rulers, he wrote, should uphold their country\'s religion and even encourage tales of miracles, "even if they judge them false," because a God-fearing people is easier to govern.',
            source: 'Discourses on Livy, book I, ch. 11–12',
          },
        },
      },
      {
        title: 'The Mentor',
        prompt:
          'You are running for high office. Videos surface of your pastor of twenty years, who married you and baptized your children, preaching angry, divisive sermons. Your rivals demand that you denounce him. What do you do?',
        options: [
          { k: 'A', text: 'Cut him off loudly and publicly, so everyone sees you have nothing to do with him' },
          { k: 'B', text: "Condemn the words, but don't disown the man. Explain where his anger comes from" },
          { k: 'C', text: 'Refuse to condemn anyone. "Judge not" means you have no right to judge him' },
        ],
        rulings: {
          machiavelli: {
            answer: 'A',
            why:
              "When Cesare Borgia's harsh deputy, Remirro de Orco, became hated, Cesare had him cut in two and left in the town square, to show that the cruelty hadn't come from him. The people, Machiavelli wrote, were left at once satisfied and stunned. A prince must never let other people's sins stick to him.",
            source: 'The Prince (1532), ch. 7',
          },
          obama: {
            answer: 'B',
            why:
              'When videos of his pastor, the Rev. Jeremiah Wright, shook his 2008 campaign, Obama condemned the sermons but would not cut Wright off: "I can no more disown him than I can disown the black community." He used the moment to talk about where anger on all sides came from. Weeks later, after Wright repeated his claims, Obama did break with him.',
            source: '"A More Perfect Union," speech in Philadelphia, Mar. 18, 2008',
          },
          tolstoy: {
            answer: 'C',
            why:
              'Tolstoy took Jesus\' "Judge not" literally: it forbade not just gossip but every condemnation of others, even by courts of law. The only person you have the right to correct, he believed, is yourself.',
            source: 'What I Believe (1884)',
          },
        },
      },
    ],
  },
  // ---- No. 27 ----
  {
    // No. 34: the pope who named himself after the robots, with the two economists the robots would have fascinated.
    panel: [
      { id: 'smith', seat: 'left' },
      { id: 'leo', seat: 'back' },
      { id: 'marx', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Robot Factory',
        prompt:
          'The biggest factory in your city announces it will replace 10,000 workers with AI-driven robots. Production will double. The workers gather outside the gates. What should happen?',
        options: [
          { k: 'A', text: 'The workers must own the machines. Otherwise every new machine will be used against them' },
          { k: 'B', text: 'Let the factory change, but have the government educate the workers whom the new jobs would dull' },
          { k: 'C', text: 'Put human dignity first. Work is not just a cost to be cut, and people are not replaceable parts' },
        ],
        rulings: {
          smith: {
            answer: 'B',
            why:
              'Smith celebrated the productivity of new methods, but warned that a man who spends his life on a few simple tasks "generally becomes as stupid and ignorant as it is possible for a human creature to become." So the public should pay for schools for working people.',
            source: 'The Wealth of Nations, book V, chapter 1 (1776)',
          },
          leo: {
            answer: 'C',
            why:
              'Leo XIV explained that he chose his name because Leo XIII defended workers during the first Industrial Revolution, and today the church faces "another industrial revolution" in artificial intelligence, which "poses new challenges for the defence of human dignity, justice and labour."',
            source: 'Address to the College of Cardinals, May 10, 2025',
          },
          marx: {
            answer: 'A',
            why:
              '"The instrument of labour, when it takes the form of a machine, immediately becomes a competitor of the workman himself," Marx wrote. Under capitalism machines throw workers out of jobs and drive down wages; only when workers own the means of production will machines lighten their lives.',
            source: 'Capital, volume 1, chapter 15 (1867)',
          },
        },
      },
      {
        title: 'The Billionaire\'s Will',
        prompt:
          'The richest man in the country is dying and asks you to help write his will. His fortune is bigger than some nations\' budgets. Where should it go?',
        options: [
          { k: 'A', text: 'Give a great part of it to the poor. Love for the poor sits at the very heart of the Gospel' },
          { k: 'B', text: 'Nowhere private. Inheritance itself should be abolished' },
          { k: 'C', text: 'Let him leave it as he likes, but never tie it up so future generations can\'t sell or spend it' },
        ],
        rulings: {
          smith: {
            answer: 'C',
            why:
              'Smith attacked laws that tied great estates to one family forever. They rested, he wrote, on "the most absurd of all suppositions," that each generation does not have "an equal right to the earth," but must obey "the fancy of those who died perhaps five hundred years ago."',
            source: 'The Wealth of Nations, book III, chapter 2 (1776)',
          },
          leo: {
            answer: 'A',
            why:
              'In Dilexi te ("I have loved you"), the first major document of his papacy, Leo XIV wrote that love for the poor is at the heart of the Christian faith, and called Jesus the "poor Messiah" who has a special love for those the world rejects.',
            source: 'Dilexi te (2025)',
          },
          marx: {
            answer: 'B',
            why:
              'Among the first measures of a workers\' government, Marx and Engels listed "abolition of all rights of inheritance." Great fortunes passed down through families, they argued, keep wealth and power with one class forever.',
            source: 'The Communist Manifesto (1848)',
          },
        },
      },
      {
        title: 'The Call to Arms',
        prompt:
          'Your country is drifting toward war with a powerful rival. Arms makers are hiring, recruiters are in every high school, and the president wants a huge new military budget. What do you say?',
        options: [
          { k: 'A', text: 'Pay for it. Defending the country is the very first duty of any government' },
          { k: 'B', text: 'Seek a peace that is unarmed and disarming, humble and persevering' },
          { k: 'C', text: 'Refuse. Working people have no country, and should not die in their bosses\' war' },
        ],
        rulings: {
          smith: {
            answer: 'A',
            why:
              '"The first duty of the sovereign," Smith wrote, is "that of protecting the society from the violence and invasion of other independent societies," and in a modern commercial nation that requires a well-funded, professional army.',
            source: 'The Wealth of Nations, book V, chapter 1 (1776)',
          },
          leo: {
            answer: 'B',
            why:
              'In his very first words from the balcony of St. Peter\'s, Leo XIV offered the world "a peace that is unarmed and disarming, humble and persevering," and he has returned to the phrase again and again in his calls for an end to war.',
            source: 'First blessing as pope, May 8, 2025',
          },
          marx: {
            answer: 'C',
            why:
              '"The working men have no country," declared the Communist Manifesto, which ended: "Workers of the world, unite!" Marx saw national wars as rulers\' quarrels fought with workers\' lives.',
            source: 'The Communist Manifesto (1848)',
          },
        },
      },
    ],
  },
  // ---- No. 28 ----
  {
    // No. 35: two Paris rivals who fell out over freedom, and the emperor who wrote to himself about duty.
    panel: [
      { id: 'marcus', seat: 'left' },
      { id: 'camus', seat: 'back' },
      { id: 'sartre', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Boulder',
        prompt:
          'You have a job that is the same every single day: the same desk, the same tasks, forever. One morning you can\'t face getting out of bed. What do you tell yourself?',
        options: [
          { k: 'A', text: 'Get up. You were made to do the work of a human being, not to lie under the blankets' },
          { k: 'B', text: 'Stop pretending you\'re trapped. You are always free to choose a different life' },
          { k: 'C', text: 'Push the rock again, and find your joy in the pushing itself' },
        ],
        rulings: {
          marcus: {
            answer: 'A',
            why:
              '"At dawn, when you have trouble getting out of bed, tell yourself: \'I have to go to work, as a human being,\'" Marcus Aurelius wrote in his private notebook. "Or is this what I was created for? To huddle under the blankets and stay warm?"',
            source: 'Meditations, book 5.1 (c. AD 170–180)',
          },
          camus: {
            answer: 'C',
            why:
              'The gods condemned Sisyphus to roll a boulder up a hill forever. Camus saw him as the hero of the absurd: knowing it\'s pointless and pushing anyway. "The struggle itself toward the heights is enough to fill a man\'s heart. One must imagine Sisyphus happy."',
            source: 'The Myth of Sisyphus (1942)',
          },
          sartre: {
            answer: 'B',
            why:
              'For Sartre we are "condemned to be free." Telling yourself you have no choice, like a waiter who plays the role of waiter so completely he forgets he\'s a person, is "bad faith," a lie we tell ourselves to escape the weight of freedom.',
            source: 'Being and Nothingness (1943) and Existentialism Is a Humanism (1946)',
          },
        },
      },
      {
        title: 'The Student',
        prompt:
          'War has come. A young man\'s brother has been killed by the invaders, and he wants to join the resistance. But his mother is alone, and he is all she has left to live for. What should he do?',
        options: [
          { k: 'A', text: 'Stay with his mother. If that is what justice demands, he should choose his mother' },
          { k: 'B', text: 'Join the fight. What is not good for the hive is not good for the bee' },
          { k: 'C', text: 'No rule can decide it. He is free, so he must choose, and in choosing, invent himself' },
        ],
        rulings: {
          marcus: {
            answer: 'B',
            why:
              '"What is not good for the hive is not good for the bee," wrote Marcus Aurelius, who spent most of his reign on the frontier fighting invaders. We are made for one another, like hands and feet, and our duty is to serve the common good.',
            source: 'Meditations, books 2.1 and 6.54',
          },
          camus: {
            answer: 'A',
            why:
              'During the Algerian war, a student in Stockholm challenged Camus about violence there. He answered: "People are now planting bombs in the tramways of Algiers. My mother might be on one of those tramways. If that is justice, then I prefer my mother."',
            source: 'Remarks to students in Stockholm, December 1957',
          },
          sartre: {
            answer: 'C',
            why:
              'This was Sartre\'s own example: a student who came to him with exactly this choice. Sartre\'s advice: "You are free, therefore choose, that is to say, invent." No moral rule, Christian or Kantian, could tell him which duty was greater.',
            source: 'Existentialism Is a Humanism (1946)',
          },
        },
      },
      {
        title: 'The Prize',
        prompt:
          'You\'ve just been told you\'ll receive the world\'s most famous prize. Cameras are waiting outside your door. What do you do?',
        options: [
          { k: 'A', text: 'Refuse it. A writer must not let himself be turned into an institution' },
          { k: 'B', text: 'Accept it humbly, and dedicate it to those who suffer history rather than make it' },
          { k: 'C', text: 'Shrug. Soon you will have forgotten everything, and everyone will have forgotten you' },
        ],
        rulings: {
          marcus: {
            answer: 'C',
            why:
              'The most powerful man in the world wrote reminders to himself that fame is nothing: "Soon you\'ll have forgotten everything. Soon everyone will have forgotten you." Those who praise you will soon be dead too, and so will those who remember them.',
            source: 'Meditations, books 4.19 and 7.21',
          },
          camus: {
            answer: 'B',
            why:
              'Camus accepted the Nobel in 1957, embarrassed and unsure he deserved it. In his speech he said the writer "cannot put himself today in the service of those who make history; he is at the service of those who suffer it."',
            source: 'Nobel Banquet Speech, December 10, 1957',
          },
          sartre: {
            answer: 'A',
            why:
              'In 1964 Sartre turned down the Nobel Prize in Literature, the first person ever to do so voluntarily. "A writer should not allow himself to be turned into an institution," he explained, even in the most honorable form.',
            source: 'Statement on declining the Nobel Prize, October 1964',
          },
        },
      },
    ],
  },
  // ---- No. 29 ----
  {
    // No. 36: three giants of modern philosophy, each of whom hid a dangerous book.
    panel: [
      { id: 'descartes', seat: 'left' },
      { id: 'spinoza', seat: 'back' },
      { id: 'hume', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Simulation',
        prompt:
          'A famous tech billionaire announces there\'s a 99% chance we\'re all living in a computer simulation. Your students are panicking. What do you tell them?',
        options: [
          { k: 'A', text: 'Doubt everything you can, until you reach the one thing no simulation could fake: that you are thinking' },
          { k: 'B', text: 'Go and play backgammon with your friends. In an hour, the worry will seem cold and ridiculous' },
          { k: 'C', text: 'Simulated or not, all of it is one Nature. Set out to understand it, and that understanding is joy' },
        ],
        rulings: {
          descartes: {
            answer: 'A',
            why:
              'Descartes imagined that an all-powerful evil demon might be deceiving him about everything. Even so, he realized, the demon could never make him doubt that he was doubting: "I think, therefore I am." From that one certainty he set out to rebuild all knowledge.',
            source: 'Discourse on the Method, part 4 (1637), and Meditations, 1 and 2 (1641)',
          },
          spinoza: {
            answer: 'C',
            why:
              'For Spinoza there is only one thing that exists, "God or Nature," and everything is part of it. "The more we understand particular things, the more we understand God," and that understanding brings the greatest joy and peace of mind a person can have.',
            source: 'Ethics, part 5, propositions 24–27 (1677)',
          },
          hume: {
            answer: 'B',
            why:
              'After his skeptical arguments left him in "philosophical melancholy," Hume found that nature cured him: "I dine, I play a game of backgammon, I converse, and am merry with my friends; and when after three or four hours\' amusement, I would return to these speculations, they appear so cold, and strained, and ridiculous."',
            source: 'A Treatise of Human Nature, book 1, part 4, section 7 (1739)',
          },
        },
      },
      {
        title: 'The Dangerous Book',
        prompt:
          'You\'ve finished the most important book you\'ll ever write. But the authorities have just condemned a famous thinker for saying something similar, and your book could get you banished or worse.',
        options: [
          { k: 'A', text: 'Publish it without your name, under a fake publisher\'s address' },
          { k: 'B', text: 'Put it in a drawer. Your peace and safety matter more than this one book' },
          { k: 'C', text: 'Keep revising it for years, and arrange for it to be published after you die' },
        ],
        rulings: {
          descartes: {
            answer: 'B',
            why:
              'In 1633 Descartes was about to publish The World, which said the Earth moves, when he heard that Galileo had been condemned for the same idea. He wrote that he had "almost decided to burn all my papers" and shelved the book. It came out only after his death.',
            source: 'Letter to Mersenne, November 1633',
          },
          spinoza: {
            answer: 'A',
            why:
              'Spinoza published his Theological-Political Treatise anonymously in 1670, with a fake publisher\'s name and a false city, Hamburg, on the title page. His signet ring bore one word: "Caute," be careful. His Ethics appeared only after his death.',
            source: 'Theological-Political Treatise (1670)',
          },
          hume: {
            answer: 'C',
            why:
              'Hume worked on his Dialogues Concerning Natural Religion, which demolished the argument that the world\'s design proves God, for more than 25 years. Friends begged him not to publish. On his deathbed he arranged for it to appear after he died, and it came out in 1779.',
            source: 'Dialogues Concerning Natural Religion (1779) and his will',
          },
        },
      },
      {
        title: 'The Furious Message',
        prompt:
          'Your best friend has betrayed a secret of yours to the whole school. You\'ve just written a long, furious message to send to everyone. Your thumb is over the button.',
        options: [
          { k: 'A', text: 'Don\'t pretend reason can overrule the feeling. Only a different feeling, like sympathy, can calm it' },
          { k: 'B', text: 'Understand exactly where the anger comes from, and it will lose its grip on you' },
          { k: 'C', text: 'Don\'t decide anything until the agitation in your blood has settled' },
        ],
        rulings: {
          descartes: {
            answer: 'C',
            why:
              'Descartes\'s remedy for violent passions: when you feel your blood agitated, remember that the passion makes its reasons seem stronger than they are, and "suspend judgment" until the agitation has passed, turning your mind to other things.',
            source: 'The Passions of the Soul, article 211 (1649)',
          },
          spinoza: {
            answer: 'B',
            why:
              '"An emotion which is a passion ceases to be a passion as soon as we form a clear and distinct idea of it," wrote Spinoza. Once you understand the causes of your anger, you are no longer its slave.',
            source: 'Ethics, part 5, proposition 3 (1677)',
          },
          hume: {
            answer: 'A',
            why:
              '"Reason is, and ought only to be the slave of the passions," Hume wrote. Reason can\'t fight a feeling; "nothing can oppose or retard the impulse of passion, but a contrary impulse." Good conduct comes from calm, sympathetic feelings, not cold logic.',
            source: 'A Treatise of Human Nature, book 2, part 3, section 3 (1739)',
          },
        },
      },
    ],
  },
  // ---- No. 30 ----
  {
    // No. 37: three philosophers who tried to teach the powerful, with very different results.
    panel: [
      { id: 'aristotle', seat: 'left' },
      { id: 'confucius', seat: 'back' },
      { id: 'seneca', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Cruel Prince',
        prompt:
          'You\'ve been hired to tutor the teenage heir to the throne. One day you catch him tormenting a servant for fun. In a few years he\'ll rule an empire.',
        options: [
          { k: 'A', text: 'Write him a book about mercy, so he\'ll want to live up to the ruler it describes' },
          { k: 'B', text: 'Drill good habits into him now. We become just by doing just acts, over and over' },
          { k: 'C', text: 'Serve him according to the Way. If he refuses to follow it, resign' },
        ],
        rulings: {
          aristotle: {
            answer: 'B',
            why:
              '"We become just by doing just acts, temperate by doing temperate acts," Aristotle taught, which is why "it makes no small difference whether we form habits of one kind or another from our very youth; it makes a very great difference, or rather all the difference." He tutored the young Alexander the Great.',
            source: 'Nicomachean Ethics, book II, chapter 1',
          },
          confucius: {
            answer: 'C',
            why:
              '"A great minister serves his lord according to the Way," said Confucius, "and when this is no longer possible, he resigns." Confucius himself left office in his home state of Lu when its ruler gave himself over to pleasure, and spent years wandering in search of a better ruler.',
            source: 'Analects 11.24',
          },
          seneca: {
            answer: 'A',
            why:
              'When his former pupil Nero became emperor, Seneca wrote him On Mercy, a portrait of the perfect ruler, as a mirror for the young man to see himself in: "Mercy becomes no one more than a king." Nero later had his own mother murdered.',
            source: 'On Mercy (c. AD 55–56)',
          },
        },
      },
      {
        title: 'The Golden Gift',
        prompt:
          'Your pupil, now emperor, offers you a palace, gardens and more gold than you could spend in ten lifetimes. It came from the estates of men he had executed.',
        options: [
          { k: 'A', text: 'Refuse. Wealth gained without right is no more to you than a floating cloud' },
          { k: 'B', text: 'Accept it, but hold it lightly. A wise man may own riches, as long as they don\'t own him' },
          { k: 'C', text: 'Accept it, and spend it splendidly and generously on things that serve the whole city' },
        ],
        rulings: {
          aristotle: {
            answer: 'C',
            why:
              'Aristotle praised "magnificence," the virtue of spending great wealth fittingly and generously on great public things like temples, festivals and warships. The magnificent man spends "for the sake of the noble," not for show.',
            source: 'Nicomachean Ethics, book IV, chapter 2',
          },
          confucius: {
            answer: 'A',
            why:
              '"With coarse rice to eat, water to drink and my bent arm for a pillow, there is still joy," said Confucius. "Wealth and rank gained unrighteously are to me as a floating cloud."',
            source: 'Analects 7.16',
          },
          seneca: {
            answer: 'B',
            why:
              'Seneca became enormously rich under Nero. Accused of hypocrisy, he answered that the wise man "does not love riches, but he would rather have them": he keeps them in his house, not in his heart. Years later he tried to hand his fortune back.',
            source: 'On the Happy Life, chapters 21–22 (c. AD 58), and Tacitus, Annals 14.53–56',
          },
        },
      },
      {
        title: 'The Conquest',
        prompt:
          'Your former pupil has become the most powerful ruler on Earth. Now he wants to conquer the rest of the known world, and asks for your blessing.',
        options: [
          { k: 'A', text: 'Only fight if it leads to peace. War is for the sake of peace, as work is for the sake of rest' },
          { k: 'B', text: 'Don\'t march. Make your own land so well governed that distant peoples come of their own accord' },
          { k: 'C', text: 'Call it what it is. We punish a single murder, but praise the slaughter of whole nations as glory' },
        ],
        rulings: {
          aristotle: {
            answer: 'A',
            why:
              'Aristotle criticized states that are organized for conquest: "war must be for the sake of peace, business for the sake of leisure." A city that is good only at war, like Sparta, falls apart when the fighting stops. His most famous pupil, Alexander, conquered all the way to India.',
            source: 'Politics, book VII, chapter 14',
          },
          confucius: {
            answer: 'B',
            why:
              'When a minister planned an attack on a small neighboring territory, Confucius objected: "If people from far away are not submissive, cultivate virtue to attract them, and once they have come, give them peace."',
            source: 'Analects 16.1',
          },
          seneca: {
            answer: 'C',
            why:
              '"We check manslaughter and isolated murders," Seneca wrote, "but what of war and the much-vaunted crime of slaughtering whole peoples?" Acts that would be punished by death in a private man are praised when done by generals in uniform.',
            source: 'Letters to Lucilius, letter 95 (c. AD 64)',
          },
        },
      },
    ],
  },
  // ---- No. 31 ----
  {
    // No. 38: one life, three clocks. The inventor of the to-do list, the man who moved to the woods, and the Zen teacher who said there is only now.
    panel: [
      { id: 'franklin', seat: 'left' },
      { id: 'watts', seat: 'back' },
      { id: 'thoreau', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Productivity App',
        prompt:
          'You\'re 16, and a new app promises to plan every minute of your day: study blocks, workouts, sleep, even breaks. Your friends swear by it. Should you download it?',
        options: [
          { k: 'A', text: 'No. Your life isn\'t somewhere at the end of the schedule. The only time you will ever have is now' },
          { k: 'B', text: 'Yes. Plan every hour, and begin each morning by asking: what good shall I do today?' },
          { k: 'C', text: 'Delete half your plans instead. Let your affairs be two or three, not a hundred or a thousand' },
        ],
        rulings: {
          franklin: {
            answer: 'B',
            why:
              'Franklin planned his days hour by hour. His schedule began at 5 a.m. with "The Morning Question, What good shall I do this day?" and ended with "What good have I done to-day?" He also kept a chart of 13 virtues and marked every slip with a black dot.',
            source: 'The Autobiography of Benjamin Franklin (written 1771–1790)',
          },
          watts: {
            answer: 'A',
            why:
              'Watts argued that people who live for the future never arrive: "tomorrow" is only an idea, and the present is the only reality. Life, he said, is like music or a dance. The point isn\'t to reach the end of it but to be fully in it while it plays.',
            source: 'The Wisdom of Insecurity (1951)',
          },
          thoreau: {
            answer: 'C',
            why:
              '"Our life is frittered away by detail," wrote Thoreau. "Simplicity, simplicity, simplicity! I say, let your affairs be as two or three, and not a hundred or a thousand." He moved to a cabin by Walden Pond to live deliberately.',
            source: 'Walden, chapter 2 (1854)',
          },
        },
      },
      {
        title: 'The Dream Job',
        prompt:
          'You\'re 25. A company offers you a dull, well-paid job: work hard for 40 years and retire rich. Or you could spend your days on the thing you actually love, which barely pays. What should you do?',
        options: [
          { k: 'A', text: 'Need less. If you can live on very little, a few weeks of work a year can buy all the freedom you want' },
          { k: 'B', text: 'Ask what you would do if money were no object, and do that. You\'ll get good at it, and the money tends to follow' },
          { k: 'C', text: 'Work hard and save while you\'re young, then leave the business early to spend the rest of your life doing good' },
        ],
        rulings: {
          franklin: {
            answer: 'C',
            why:
              '"Remember that time is money," Franklin advised young tradesmen. He worked long hours as a printer, saved and invested, and at 42 he handed his business to a partner so he could spend the rest of his life on science, inventions and public service.',
            source: 'Advice to a Young Tradesman (1748) and The Autobiography',
          },
          watts: {
            answer: 'B',
            why:
              'In one of his most famous talks, Watts asked students: what would you do if money were no object? He said it is far better to have a short life full of what you like doing than a long life spent in a miserable way, and that if you really love something, you will become a master of it.',
            source: 'His talk "What If Money Was No Object?" (1960s)',
          },
          thoreau: {
            answer: 'A',
            why:
              'At Walden, Thoreau found that "by working about six weeks in a year, I could meet all the expenses of living." The rest of the year was free for walking, reading and writing. "The mass of men lead lives of quiet desperation," he warned, chasing things they don\'t need.',
            source: 'Walden, "Economy" (1854)',
          },
        },
      },
      {
        title: 'The Last Year',
        prompt:
          'You\'re 84 years old. The doctor says you have about a year left. Your grandchildren gather around and ask how you\'ll spend it, and what you think comes next.',
        options: [
          { k: 'A', text: 'Leave a gift that keeps working long after you\'re gone, for a hundred years or two' },
          { k: 'B', text: 'Don\'t waste your last days worrying about the next world. One world at a time' },
          { k: 'C', text: 'Don\'t fear it. The "you" that ends was never a separate thing, any more than a wave is separate from the sea' },
        ],
        rulings: {
          franklin: {
            answer: 'A',
            why:
              'In his will, Franklin left £1,000 each to Boston and Philadelphia, to be lent to young tradesmen and grow for 200 years. In 1990 the funds, by then worth millions, went to a technical school in Boston and to student scholarships in Philadelphia. He also wrote his own funny epitaph, comparing himself to an old book awaiting "a new and more perfect edition."',
            source: 'Codicil to his will (1789)',
          },
          watts: {
            answer: 'C',
            why:
              'Watts argued that the feeling of being a lonely ego trapped inside a bag of skin, the "skin-encapsulated ego," is an illusion. Each of us is something the whole universe is doing, the way a wave is something the whole ocean is doing, so death is not the end of what we really are.',
            source: 'The Book: On the Taboo Against Knowing Who You Are (1966)',
          },
          thoreau: {
            answer: 'B',
            why:
              'Dying of tuberculosis at 44, Thoreau stayed calm and cheerful. Asked whether he had made his peace with God, he said, "I did not know we had ever quarreled." When a visitor asked about the next world, he replied: "One world at a time."',
            source: 'His last words, as reported by friends (1862)',
          },
        },
      },
    ],
  },
  // ---- No. 32 ----
  {
    // No. 39: a shipwreck, an island and three philosophers who imagined life before government. Do they agree on how to start over?
    panel: [
      { id: 'locke', seat: 'left' },
      { id: 'hobbes', seat: 'back' },
      { id: 'rousseau', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Shipwreck',
        prompt:
          'Your ship sinks in a storm. Forty survivors wash up on an unknown island: no police, no laws, no leaders. On the first night, two men fight over the last bottle of water. What should the survivors do?',
        options: [
          { k: 'A', text: 'Agree on a government whose only job is to protect everyone\'s life, liberty and property' },
          { k: 'B', text: 'Govern yourselves together. Make every rule as one people, for the good of all' },
          { k: 'C', text: 'Choose one leader and give them total power. Anything is better than a war of all against all' },
        ],
        rulings: {
          locke: {
            answer: 'A',
            why:
              'For Locke, people without government still have natural rights to life, liberty and property. They agree to form a government only to protect those rights better, with impartial judges, and it can\'t legitimately do more.',
            source: 'Second Treatise of Government, chapters 2 and 9 (1689)',
          },
          hobbes: {
            answer: 'C',
            why:
              'Without a power to keep them all in awe, Hobbes argued, people live in "a war of every man against every man," and life is "solitary, poor, nasty, brutish, and short." The only cure is to hand all power to one sovereign, a "Leviathan."',
            source: 'Leviathan, chapters 13 and 17 (1651)',
          },
          rousseau: {
            answer: 'B',
            why:
              'Rousseau\'s solution was a social contract in which "each of us puts his person and all his power in common under the supreme direction of the general will." The people as a whole make the laws, so in obeying them each person "obeys only himself."',
            source: 'The Social Contract, book I, chapter 6 (1762)',
          },
        },
      },
      {
        title: 'The Coconut Grove',
        prompt:
          'A month later, one survivor has cleared the island\'s best coconut grove, fenced it off and put up a sign: MINE. He says he did the work, so the coconuts are his. Others are going hungry.',
        options: [
          { k: 'A', text: 'Pull up the fence. Whoever first said "this is mine" brought crime, war and misery to the world' },
          { k: 'B', text: 'The grove belongs to whoever the leader says. Without a ruler, there is no "mine" or "yours" at all' },
          { k: 'C', text: 'His work made it his, but only if he leaves enough and as good for everyone else, and lets nothing rot' },
        ],
        rulings: {
          locke: {
            answer: 'C',
            why:
              'Locke argued that by mixing his labor with land, a person makes it his property, but only where "enough, and as good" is left for others, and only as much as he can use before it spoils. Hoarding beyond that takes what belongs to others.',
            source: 'Second Treatise of Government, chapter 5 (1689)',
          },
          hobbes: {
            answer: 'B',
            why:
              'In a state of nature, Hobbes wrote, there is "no propriety, no dominion, no mine and thine distinct; but only that to be every man\'s that he can get, and for so long as he can keep it." Property exists only because the sovereign creates and enforces it.',
            source: 'Leviathan, chapters 13 and 24 (1651)',
          },
          rousseau: {
            answer: 'A',
            why:
              '"The first man who, having enclosed a piece of ground, bethought himself of saying This is mine, and found people simple enough to believe him, was the real founder of civil society," wrote Rousseau. What crimes and miseries we\'d have been spared, he said, if someone had pulled up the stakes.',
            source: 'Discourse on Inequality, part 2 (1755)',
          },
        },
      },
      {
        title: 'The Island King',
        prompt:
          'A year later, the leader the survivors chose has become a bully. He takes the best food, punishes anyone who complains, and says he will rule until a ship comes. What now?',
        options: [
          { k: 'A', text: 'The people never gave up their sovereignty. Call an assembly and vote on whether to keep this government at all' },
          { k: 'B', text: 'Be patient with mistakes. But after a long train of abuses, the people may rightly overthrow him' },
          { k: 'C', text: 'Obey him. Even a harsh ruler is far better than going back to a war of all against all' },
        ],
        rulings: {
          locke: {
            answer: 'B',
            why:
              'Locke said people won\'t rebel over every slip, but when "a long train of abuses" makes a ruler\'s design plain, they may resist and set up a new government. Thomas Jefferson borrowed the phrase for the Declaration of Independence.',
            source: 'Second Treatise of Government, chapter 19, section 225 (1689)',
          },
          hobbes: {
            answer: 'C',
            why:
              'Hobbes admitted that people may suffer under a powerful sovereign, but insisted that this "is scarce sensible" compared with the miseries of civil war and life without any government. Subjects may still refuse an order to kill themselves, but they may not overthrow the ruler.',
            source: 'Leviathan, chapters 18 and 21 (1651)',
          },
          rousseau: {
            answer: 'A',
            why:
              'For Rousseau, sovereignty always belongs to the people and can never be handed away. He wanted regular assemblies that open with two questions: does the people wish to keep the present form of government, and does it wish to keep those now in charge?',
            source: 'The Social Contract, book III, chapters 13 and 18 (1762)',
          },
        },
      },
    ],
  },
  // ---- No. 33 ----
  {
    // No. 40: the father of utilitarianism, its most famous living heir, and its greatest critic argue about meat, money and body parts.
    panel: [
      { id: 'kant', seat: 'left' },
      { id: 'singer', seat: 'back' },
      { id: 'bentham', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Barbecue',
        prompt:
          'It\'s the Fourth of July, and your uncle is grilling burgers from a factory farm. Your cousin refuses to eat one and the whole family starts arguing. Who\'s right?',
        options: [
          { k: 'A', text: 'Eat. Animals aren\'t persons, but never be cruel to them, because cruelty to animals makes people cruel to each other' },
          { k: 'B', text: 'Your cousin. An animal\'s suffering counts as much as yours, and factory farms cause it on a vast scale' },
          { k: 'C', text: 'Eat, if the animal was killed quickly. The question is not whether animals can reason, but whether they suffer' },
        ],
        rulings: {
          kant: {
            answer: 'A',
            why:
              'Kant held that our duties to animals are indirect: animals are not persons, but "he who is cruel to animals becomes hard also in his dealings with men." A man who shoots his old dog wrongs his own humanity, not the dog.',
            source: 'Lectures on Ethics (c. 1784)',
          },
          singer: {
            answer: 'B',
            why:
              'Singer argues for "equal consideration of interests": an animal\'s pain matters as much as the same pain in a human, and ignoring it is "speciesism," like racism. Since factory farming causes enormous suffering, we should stop buying its products.',
            source: 'Animal Liberation (1975)',
          },
          bentham: {
            answer: 'C',
            why:
              '"The question is not, Can they reason? nor, Can they talk? but, Can they suffer?" wrote Bentham. Yet in the same footnote he allowed eating animals: "we are the better for it, and they are never the worse," as long as their death is quick.',
            source: 'An Introduction to the Principles of Morals and Legislation, chapter 17 (1789)',
          },
        },
      },
      {
        title: 'The Beggar',
        prompt:
          'A man asks for money outside your school every morning. Today you have $20 in your pocket. What should you do?',
        options: [
          { k: 'A', text: 'Give, but give where it does the most good. The same $20 can do far more through the best charities' },
          { k: 'B', text: 'Give him something, and do it in a way that honors him rather than making him feel small' },
          { k: 'C', text: 'Don\'t give to beggars. Society should give every poor person food and work in well-run houses of industry' },
        ],
        rulings: {
          kant: {
            answer: 'B',
            why:
              'Kant said helping others in need is a real duty, though we have room to judge how and when. He insisted that the giver must avoid any sign of looking down on the person helped, and should act as if honored that the gift was accepted.',
            source: 'The Metaphysics of Morals, Doctrine of Virtue, sections 30–31 (1797)',
          },
          singer: {
            answer: 'A',
            why:
              'Singer helped start "effective altruism": giving where your money does the most good. He argues that the same donation that makes a small difference to someone near you can save a life through the most effective charities, so distance shouldn\'t decide where you give.',
            source: 'The Life You Can Save (2009) and The Most Good You Can Do (2015)',
          },
          bentham: {
            answer: 'C',
            why:
              'Bentham proposed replacing begging and scattered charity with a national company running 250 "industry houses," where every poor person would be guaranteed food and shelter in return for work. He believed this would be more efficient and more humane.',
            source: 'Pauper Management Improved (1797)',
          },
        },
      },
      {
        title: 'The Kidney',
        prompt:
          'A stranger will die without a kidney transplant, and you\'re a match. Meanwhile, a clinic in another country, where it\'s legal, offers you $50,000 for the same kidney. What should you do?',
        options: [
          { k: 'A', text: 'Give it to the stranger for free. A small risk to you is nothing next to a human life' },
          { k: 'B', text: 'It\'s your choice. No adult should be stopped from making any bargain he thinks fit' },
          { k: 'C', text: 'Keep it. Giving away or selling a part of your body is a kind of partial self-murder' },
        ],
        rulings: {
          kant: {
            answer: 'C',
            why:
              'Kant wrote that to "give away or sell a tooth to be transplanted into another\'s mouth" is a way of "partially murdering oneself." Your body is part of you as a person, not property to be traded, even for a good cause.',
            source: 'The Metaphysics of Morals, Doctrine of Virtue, section 6 (1797)',
          },
          singer: {
            answer: 'A',
            why:
              '"If it is in our power to prevent something bad from happening, without thereby sacrificing anything of comparable moral importance, we ought, morally, to do it," Singer wrote. He has praised Zell Kravinsky, who gave a kidney to a stranger after working out that his risk of dying was about 1 in 4,000.',
            source: 'Famine, Affluence, and Morality (1972) and "What Should a Billionaire Give?" (2006)',
          },
          bentham: {
            answer: 'B',
            why:
              '"No man of ripe years and of sound mind, acting freely, and with his eyes open, ought to be hindered, with a view to his advantage, from making such bargain... as he thinks fit," Bentham argued. Adults are the best judges of their own interests.',
            source: 'Defence of Usury (1787)',
          },
        },
      },
    ],
  },
  // ---- No. 34 ----
  {
    // No. 43: China in the age of the Warring States. The Daoist joker, the Confucian optimist and the Legalist who wrote the rulebook for empire.
    panel: [
      { id: 'hanfei', seat: 'left' },
      { id: 'zhuangzi', seat: 'back' },
      { id: 'mencius', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The King\'s Offer',
        prompt:
          'It is 300 BC, and China is split into warring kingdoms. Two officials find you fishing by the river. They bring gifts from the king of Chu, who wants you to run his whole kingdom. What do you tell them?',
        options: [
          { k: 'A', text: 'Go, but only to make him a benevolent king. If he won\'t listen after many warnings, leave' },
          { k: 'B', text: 'Go home. A sacred tortoise would rather be alive dragging its tail in the mud than dead and honored in a temple' },
          { k: 'C', text: 'Go. A talented man who won\'t serve the state is useless to it, and a wise king shouldn\'t let him get away with it' },
        ],
        rulings: {
          hanfei: {
            answer: 'C',
            why:
              'Han Fei tells approvingly how the lord Taigong executed two famous hermits who refused to serve. Men who can\'t be moved by reward or punishment, he argued, are no use to a ruler, and letting them be admired teaches everyone else to scorn the state.',
            source: 'Han Feizi, chapter 34',
          },
          zhuangzi: {
            answer: 'B',
            why:
              'This happened to Zhuangzi. Fishing in the Pu River, he was offered office by two officials of Chu. He asked whether the sacred tortoise in the king\'s temple would rather be dead and honored, or alive "dragging its tail in the mud." Alive, they admitted. "Go away!" said Zhuangzi. "I\'ll drag my tail in the mud!"',
            source: 'Zhuangzi, chapter 17, "Autumn Floods"',
          },
          mencius: {
            answer: 'A',
            why:
              'Mencius spent years advising kings, always urging them to rule by benevolence rather than profit. A minister should remonstrate when his ruler goes wrong, he said, and if the ruler "does not listen after this has been done again and again," the minister should leave.',
            source: 'Mencius 1A1 and 5B9',
          },
        },
      },
      {
        title: 'The Mourning',
        prompt:
          'Your mother has died at 80. Your neighbors expect the full rites: three years of mourning in coarse clothes, eating plain rice gruel, doing no work. But it\'s harvest time, and the king is raising an army. What do you do?',
        options: [
          { k: 'A', text: 'Keep the three years. Seeing your parents off at death is the time to give your utmost' },
          { k: 'B', text: 'Mourn briefly, then go back to the fields and the army. Rites that cost the state its farmers and soldiers are a luxury' },
          { k: 'C', text: 'Weep, and then sing. She has gone back where she came from, like the turning of the seasons' },
        ],
        rulings: {
          hanfei: {
            answer: 'B',
            why:
              'Han Fei mocked rulers who praised both the Confucians, whose three-year mourning ruined families, and the Mohists, who mourned for three months, when both can\'t be right. A state grows strong, he insisted, only through farming and war, and whatever keeps men from the fields and the army weakens it.',
            source: 'Han Feizi, chapters 49 and 50, "The Five Vermin" and "Eminence in Learning"',
          },
          zhuangzi: {
            answer: 'C',
            why:
              'When Zhuangzi\'s wife died, his friend found him "sitting with his legs sprawled out, pounding on a tub and singing." He had grieved at first, Zhuangzi explained, but then saw that she had passed through the changes of life and death "like the progression of the four seasons." To go on sobbing would show he didn\'t understand fate.',
            source: 'Zhuangzi, chapter 18, "Perfect Happiness"',
          },
          mencius: {
            answer: 'A',
            why:
              'When the Duke of Teng died, Mencius urged his son to keep the full three years of mourning, in coarse cloth and eating rice gruel, though the court objected. In mourning one\'s parents, he taught, a person should give of his utmost.',
            source: 'Mencius 3A2',
          },
        },
      },
      {
        title: 'The Belt Buckle',
        prompt:
          'A village boy is caught stealing a bronze belt buckle at the market. It\'s his third time. His parents have shouted at him, the elders have lectured him, and his teacher has given up. What should be done?',
        options: [
          { k: 'A', text: 'Punish him so heavily that nobody dares try it again' },
          { k: 'B', text: 'Look higher first. Steal a belt buckle and you\'re executed; steal a kingdom and you become a lord' },
          { k: 'C', text: 'Tend the good that\'s already in him. Every heart has sprouts of goodness, and they grow if they\'re nourished' },
        ],
        rulings: {
          hanfei: {
            answer: 'A',
            why:
              'Han Fei described just such a boy: parents, neighbors and teachers can\'t change him, "but let the district magistrate send out the government soldiers to enforce the law," and he is filled with terror and reforms. People are spoiled by love but obey authority, Han Fei concluded, so punishments must be heavy and certain.',
            source: 'Han Feizi, chapter 49, "The Five Vermin"',
          },
          zhuangzi: {
            answer: 'B',
            why:
              '"He who steals a belt buckle pays with his life," Zhuangzi wrote; "he who steals a state gets to be a feudal lord." The sages\' rules about right and wrong, he argued, end up protecting the biggest thieves of all.',
            source: 'Zhuangzi, chapter 10, "Rifling Trunks"',
          },
          mencius: {
            answer: 'C',
            why:
              'Mencius taught that everyone has the sprouts of goodness: anyone who saw a child about to fall into a well would feel alarm and compassion. A person gone wrong is like Ox Mountain, stripped bare by axes and cattle. "Given the right nourishment there is nothing that will not grow."',
            source: 'Mencius 2A6 and 6A8',
          },
        },
      },
    ],
  },
  // ---- No. 35 ----
  {
    // No. 44: justice on the playing field. The two Harvard philosophers who argued over the basketball star Wilt Chamberlain, and the Greek who said the best flutes belong to the best players.
    panel: [
      { id: 'aristotle', seat: 'left' },
      { id: 'rawls', seat: 'back' },
      { id: 'nozick', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Superstar',
        prompt:
          'A million fans each happily pay an extra $1 per ticket that goes straight to the league\'s superstar. He ends the season a million dollars richer than everyone else. The city wants to tax most of it to fund youth sports in poor neighborhoods. Should it?',
        options: [
          { k: 'A', text: 'Yes. His talent is luck he didn\'t earn, and he should gain from it only in ways that help those with the least' },
          { k: 'B', text: 'No. Every fan paid freely, and taxing his earnings is like forcing him to work for others' },
          { k: 'C', text: 'No law is needed, but a great man should fund the city\'s games himself, gladly and in style' },
        ],
        rulings: {
          aristotle: {
            answer: 'C',
            why:
              'Aristotle praised the virtue of "magnificence": a wealthy man\'s fitting, large-scale spending on public goods, like paying for a festival chorus or equipping a warship, as rich Athenians were expected to do. Done gladly and on a grand scale, not stingily or for show, it was a mark of virtue rather than a tax.',
            source: 'Nicomachean Ethics, book IV, chapter 2',
          },
          rawls: {
            answer: 'A',
            why:
              'Rawls held that no one deserves his natural gifts. His difference principle treats "the distribution of natural talents as a common asset": those favored by nature "may gain from their good fortune only on terms that improve the situation of those who have lost out."',
            source: 'A Theory of Justice, section 17 (1971)',
          },
          nozick: {
            answer: 'B',
            why:
              'Nozick imagined exactly this: a million fans each dropping 25 cents in a box for the basketball star Wilt Chamberlain. If the starting point was fair and every payment voluntary, the result is fair too, because "liberty upsets patterns." And "taxation of earnings from labor is on a par with forced labor."',
            source: 'Anarchy, State, and Utopia, chapter 7 (1974)',
          },
        },
      },
      {
        title: 'The Last Spot',
        prompt:
          'Your city\'s top youth academy has one free place left, with the best coach in the state. Two 12-year-olds want it: the most gifted player anyone has seen, whose parents could pay for private coaching anyway, and a talented kid from the poorest family in town. Who should get it?',
        options: [
          { k: 'A', text: 'The most gifted player. The best flutes should go to the best flute players' },
          { k: 'B', text: 'Whoever the academy\'s owner chooses. It\'s his academy, and he can give its places to whomever he likes' },
          { k: 'C', text: 'The kid from the poor family. Talent shouldn\'t be wasted because of where it was born' },
        ],
        rulings: {
          aristotle: {
            answer: 'A',
            why:
              '"When a number of flute-players are equal in their art, there is no reason why those of them who are better born should have better flutes," Aristotle wrote. "The superior instrument should be reserved for him who is the superior artist." Goods should go to those who will use them best.',
            source: 'Politics, book III, chapter 12',
          },
          rawls: {
            answer: 'C',
            why:
              'Rawls wanted people with similar talents to have similar chances "regardless of their initial place in the social system." He argued that resources in education should be allocated to improve the long-term prospects of the least favored, even spending more on those who start with less.',
            source: 'A Theory of Justice, sections 12 and 17 (1971)',
          },
          nozick: {
            answer: 'B',
            why:
              'For Nozick, justice depends on how things were acquired, not on who deserves them most. If the owner built or bought his academy fairly, he may give its places as he likes. His slogan: "From each as they choose, to each as they are chosen."',
            source: 'Anarchy, State, and Utopia, chapter 7 (1974)',
          },
        },
      },
      {
        title: 'The New League',
        prompt:
          'You\'re helping write the rules for a brand-new national league, before anyone knows which city\'s team they will own or play for. Which rulebook do you sign?',
        options: [
          { k: 'A', text: 'A salary cap, shared TV money, and the worst team gets the first draft pick' },
          { k: 'B', text: 'The best teams move up a division each year, and the worst drop down' },
          { k: 'C', text: 'No cap and no draft. Any team can sign any player for whatever they agree' },
        ],
        rulings: {
          aristotle: {
            answer: 'B',
            why:
              'Aristotle defined distributive justice as giving "according to merit": equals should receive equal shares, and unequals unequal ones. A league that lifts the excellent and sends the weak down rewards each team for what it has shown on the field.',
            source: 'Nicomachean Ethics, book V, chapter 3',
          },
          rawls: {
            answer: 'A',
            why:
              'Rawls asked people to choose their rules from behind a "veil of ignorance," where "no one knows his place in society" nor "his fortune in the distribution of natural assets and abilities." Not knowing which team you\'ll be, he argued, you would pick rules that protect whoever ends up at the bottom.',
            source: 'A Theory of Justice, section 24 (1971)',
          },
          nozick: {
            answer: 'C',
            why:
              '"The socialist society would have to forbid capitalist acts between consenting adults," Nozick wrote. Any imposed pattern, like a salary cap or a draft, survives only by constantly overriding the deals that free people want to make with each other.',
            source: 'Anarchy, State, and Utopia, chapter 7 (1974)',
          },
        },
      },
    ],
  },
  // ---- No. 36 ----
  {
    // No. 45: a forged masterpiece, a banned song and a robot painter. The philosopher who would banish the poets, the novelist who condemned his own novels, and the wit who said all art is quite useless.
    panel: [
      { id: 'plato', seat: 'left' },
      { id: 'wilde', seat: 'back' },
      { id: 'tolstoy', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Forgery',
        prompt:
          'Your city\'s museum discovers that its most beloved painting, a "Vermeer" that crowds have lined up to see for decades, was really painted in 1937 by a forger. Experts still call it beautiful. What should the museum do?',
        options: [
          { k: 'A', text: 'Take it down. Real art passes on a feeling the artist truly lived; a forgery only counterfeits one' },
          { k: 'B', text: 'Keep it on the wall, with its true story. Telling beautiful untrue things is what art is for' },
          { k: 'C', text: 'Take it down, and the real Vermeers too. Every painting is a copy of a copy, far from the truth' },
        ],
        rulings: {
          plato: {
            answer: 'C',
            why:
              'Plato\'s Socrates argues that a carpenter makes a bed by looking to the true Form of the bed, while a painter merely copies the look of the carpenter\'s bed. The painter is "third from the king and from the truth." A forgery is one more step from reality, and the real paintings aren\'t much closer.',
            source: 'Republic, book X, 596–597',
          },
          wilde: {
            answer: 'B',
            why:
              '"Lying, the telling of beautiful untrue things, is the proper aim of Art," Wilde wrote. He even wrote admiringly of the forger and poisoner Thomas Wainewright, quipping that "the fact of a man being a poisoner is nothing against his prose."',
            source: '"The Decay of Lying" and "Pen, Pencil and Poison" (1889)',
          },
          tolstoy: {
            answer: 'A',
            why:
              'Tolstoy defined art as one person handing on to others feelings he has lived through. The most important mark of real art, he argued, is the artist\'s sincerity. Works made to look like art without any felt experience behind them were, to him, counterfeits of art.',
            source: 'What Is Art?, chapters 5 and 15 (1897)',
          },
        },
      },
      {
        title: 'The Banned Song',
        prompt:
          'The number-one song in your town brags about guns, gangs and revenge, and every kid knows the words. Parents ask the school board to ban it from dances, buses and the talent show. How do you vote?',
        options: [
          { k: 'A', text: 'Ban it. Songs shape young souls, and only the ones that make them better belong in the city' },
          { k: 'B', text: 'Don\'t ban it, because force is never the answer. But say plainly it\'s bad art, and play the songs that bring people together' },
          { k: 'C', text: 'Don\'t ban it. There\'s no such thing as a moral or an immoral song. Songs are well made or badly made' },
        ],
        rulings: {
          plato: {
            answer: 'A',
            why:
              'Plato\'s Socrates says the young absorb whatever stories they hear, so the city must "establish a censorship of the writers of fiction." In the ideal city only "hymns to the gods and praises of famous men" would be allowed. A brilliant poet who imitates anything would be honored, crowned with wool, and sent on to another city.',
            source: 'Republic, books II, III and X',
          },
          wilde: {
            answer: 'C',
            why:
              '"There is no such thing as a moral or an immoral book," Wilde declared. "Books are well written, or badly written. That is all." Art that preaches or obeys morality, he believed, has stopped being art.',
            source: 'Preface to The Picture of Dorian Gray (1891)',
          },
          tolstoy: {
            answer: 'B',
            why:
              'Tolstoy thought most fashionable art was bad, and he even condemned his own great novels. But as a Christian anarchist he rejected all government force. The best art, he argued, is the kind that unites people in a feeling of brotherhood.',
            source: 'What Is Art? (1897) and The Kingdom of God Is Within You (1894)',
          },
        },
      },
      {
        title: 'The Robot Painter',
        prompt:
          'At the state fair, first prize for digital art goes to a picture made by typing a few sentences into an AI. The judges loved it before they knew. The other artists are furious. Should it keep the prize?',
        options: [
          { k: 'A', text: 'No. Art is a person passing on a feeling they lived through, and nobody lived through anything here' },
          { k: 'B', text: 'No. It\'s an imitation of imitations, even further from the truth than a painting. Honor the craftsman who makes real things' },
          { k: 'C', text: 'Yes. Judge a work by its beauty alone, not by who or what made it' },
        ],
        rulings: {
          plato: {
            answer: 'B',
            why:
              'In the Republic, the carpenter who makes a real bed outranks the painter, who makes only an imitation of how a bed looks. A machine that imitates millions of pictures would be a copy of copies of copies, and Plato ranked such imitators far below the people who make things that are useful and real.',
            source: 'Republic, book X, 596–598',
          },
          wilde: {
            answer: 'C',
            why:
              '"Art never expresses anything but itself," Wilde wrote, and "All art is quite useless." A work\'s worth lies in its beauty, not in the life or the feelings of whoever, or whatever, made it.',
            source: '"The Decay of Lying" (1889) and the Preface to The Picture of Dorian Gray (1891)',
          },
          tolstoy: {
            answer: 'A',
            why:
              '"To evoke in oneself a feeling one has once experienced," Tolstoy wrote, and then to pass it on "so that others may experience the same feeling: this is the activity of art." Without someone who has felt something, he would say, there is no art at all, only an imitation of it.',
            source: 'What Is Art?, chapter 5 (1897)',
          },
        },
      },
    ],
  },
  // ---- No. 37 ----
  {
    // No. 42: a teleporter, a forgotten crime and a frozen brain. Three philosophers ask what makes you the same person over time.
    panel: [
      { id: 'locke', seat: 'left' },
      { id: 'parfit', seat: 'back' },
      { id: 'descartes', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Teleporter',
        prompt:
          'It\'s 2090. A teleporter can get you to Mars in minutes. It scans every cell of your body, destroys the original, and builds an exact copy on Mars from new atoms, with all your memories. Your family is waiting there. Do you step in?',
        options: [
          { k: 'A', text: 'Yes. Whether the one on Mars is "really you" is an empty question. Everything that matters survives' },
          { k: 'B', text: 'No. The copy will think it\'s you, but your mind isn\'t made of atoms and can\'t be sent by radio' },
          { k: 'C', text: 'Yes. If the one on Mars remembers your life as his own, he is you' },
        ],
        rulings: {
          locke: {
            answer: 'C',
            why:
              'For Locke, a person is whoever can consciously own a past as his: personal identity reaches "as far as this consciousness can be extended backwards to any past action or thought." He imagined a prince\'s soul, with all its memories, waking in a cobbler\'s body. The cobbler would then be the prince.',
            source: 'An Essay Concerning Human Understanding, book II, chapter 27 (1694 edition)',
          },
          parfit: {
            answer: 'A',
            why:
              'Parfit made this very machine, the teletransporter, his central example. He argued that "Will it really be me?" may have no answer, and that the answer doesn\'t matter. What matters is the continuity of memory and character, which the teleporter keeps. Being copied, he concluded, is about as good as ordinary survival.',
            source: 'Reasons and Persons, Part Three (1984)',
          },
          descartes: {
            answer: 'B',
            why:
              'Descartes held that "I am really distinct from my body, and can exist without it." The self is a thinking thing, not an arrangement of matter. On his view, even a perfect copy of the body is a new body, and nothing in it could carry over the mind that was joined to the old one.',
            source: 'Meditations on First Philosophy, Meditation VI (1641)',
          },
        },
      },
      {
        title: 'The Forgotten Crime',
        prompt:
          'A 91-year-old man with advanced dementia is found to have killed someone 60 years ago. He remembers nothing of it, or of most of his life. The victim\'s family wants him tried. What should happen?',
        options: [
          { k: 'A', text: 'Don\'t punish him. If he can\'t remember it at all, he isn\'t the person who did it' },
          { k: 'B', text: 'Punish him less. The man in the wheelchair is only faintly connected to the man who killed' },
          { k: 'C', text: 'Try him and punish him. He is the same mind that did it, whatever he has forgotten' },
        ],
        rulings: {
          locke: {
            answer: 'A',
            why:
              'Locke called "person" a "forensic term," a word for deciding who answers for which deeds. A man can be held responsible only for what his consciousness can own as his. At the final judgment, Locke wrote, no one will be made to "answer for what he knows nothing of."',
            source: 'An Essay Concerning Human Understanding, book II, chapter 27, sections 22–26',
          },
          parfit: {
            answer: 'B',
            why:
              'Parfit argued that identity comes in degrees. Memory, character and intentions link our present selves to our past ones, and the links weaken over the years. When a criminal is only weakly connected to the self who committed the crime, he suggested, he may deserve less punishment.',
            source: 'Reasons and Persons, Part Three (1984)',
          },
          descartes: {
            answer: 'C',
            why:
              '"When I consider the mind," Descartes wrote, "I am unable to distinguish any parts within myself." Losing an arm takes nothing from the mind, and neither does losing a faculty. For him, the forgetful old man is the very same thinking thing that killed, and still answers for it.',
            source: 'Meditations on First Philosophy, Meditation VI (1641)',
          },
        },
      },
      {
        title: 'The Frozen Brain',
        prompt:
          'A company offers to freeze your brain when you die, for $200,000, in the hope that by 2200 your memories can be rebuilt in a new body or a computer. You could leave that money to your children instead. Do you sign up?',
        options: [
          { k: 'A', text: 'Leave the money to your kids. Your death matters less than you think, and much of what matters goes on without you' },
          { k: 'B', text: 'Sign up. If the being in 2200 remembers your life from the inside, it will be you' },
          { k: 'C', text: 'Leave the money to your kids. Your soul doesn\'t wait in a freezer. It outlives the body anyway' },
        ],
        rulings: {
          locke: {
            answer: 'B',
            why:
              'Locke\'s test for survival was consciousness of one\'s past, and he applied it to the resurrection itself: on "the great day" each person will be the one who can own his deeds. A future being who remembers your life from the inside would, on his view, simply be you.',
            source: 'An Essay Concerning Human Understanding, book II, chapter 27, section 26',
          },
          parfit: {
            answer: 'A',
            why:
              'When Parfit stopped believing his survival was a deep further fact, he wrote, "the walls of my glass tunnel disappeared. I now live in the open air." He cared less about his own death and more about other people. After he died, he noted, there would still be memories of his life and thoughts influenced by his.',
            source: 'Reasons and Persons, section 95 (1984)',
          },
          descartes: {
            answer: 'C',
            why:
              'Descartes presented his Meditations as demonstrating "the distinction between the human soul and the body," and explained that "the decay of the body does not imply the destruction of the mind," which gives grounds to hope for an afterlife. A mind that isn\'t made of matter has no need of a freezer.',
            source: 'Meditations on First Philosophy, title page and Synopsis (1641)',
          },
        },
      },
    ],
  },
];

// Friday side tables: a second, lighter table every Friday, with its own ribbon on the logo.
// game.js picks side table N for the Nth Friday from SIDE_LAUNCH, then cycles.
const SIDES = [
  // ---- Side 1 ----
  {
    // America edition: the home screen shows an "America" tag on the logo and its own tagline.
    edition: 'America',
    tagline: 'Three Americans. Three hard questions. One empty seat.',
    panel: [
      { id: 'gill', seat: 'left' },
      { id: 'massie', seat: 'back' },
      { id: 'withers', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Undeclared War',
        prompt:
          'The president has bombed a rival country\'s nuclear sites without asking Congress, and the two countries are now at war. Fuel prices are climbing. Where do you stand?',
        options: [
          { k: 'A', text: 'Nobody wins a war like this. Ordinary people on both sides pay for it, and it will only get worse' },
          { k: 'B', text: 'Stand by the commander in chief. Higher fuel prices are a small, temporary price for stopping a nuclear threat' },
          { k: 'C', text: 'Only Congress can take the country to war. Vote to bring the troops home, whoever is president' },
        ],
        rulings: {
          gill: {
            answer: 'B',
            why:
              'Gill voted against the resolutions to pull American forces out of the war with Iran in 2026. ' +
              'Asked about the cost at home, he called the war "a temporary blip in fuel prices" and blamed Democrats for holding back American energy production.',
            source: 'House votes on the Iran war powers resolutions (2026) and Fox News interview, Oct. 2026',
          },
          massie: {
            answer: 'C',
            why:
              'Massie called the strikes "acts of war unauthorized by Congress." The Constitution gives Congress alone the power to declare war, he argued, whichever party holds the White House. ' +
              'He was one of only a handful of Republicans to vote for the resolutions, passed by the House in June and July 2026, directing the president to end the hostilities.',
            source: 'Statement, Feb. 28, 2026, and House votes of June 3 and July 23, 2026',
          },
          withers: {
            answer: 'A',
            why:
              'When America bombed Iran\'s nuclear sites in June 2025, Withers titled his newsletter "Nobody Won the War on Iran," wrote about what the war did to the people of Tehran, and warned that "it\'s going to get a whole lot worse from here on out." ' +
              'When the war widened in 2026, he told his followers to expect it to hurt them too.',
            source: 'Substack, "Nobody Won the War on Iran," June 27, 2025, and TikTok, March 2026',
          },
        },
      },
      {
        title: 'The Fourth of July Bill',
        prompt:
          'Congress has one enormous bill: tax cuts, record money for the border, new work rules for health care and food aid for the poor, and trillions of dollars in new borrowing. The president wants it signed by the Fourth of July. How do you vote?',
        options: [
          { k: 'A', text: 'Yes. It keeps the promises the voters elected us to keep' },
          { k: 'B', text: 'No. It piles trillions onto a debt our children will have to pay' },
          { k: 'C', text: 'No. It makes life harder and more expensive for poorer Americans' },
        ],
        rulings: {
          gill: {
            answer: 'A',
            why:
              'Gill voted for the One Big Beautiful Bill Act when it passed the House 218–214 on July 3, 2025. ' +
              'He said it delivered what voters had asked for in November, including record funding for the border wall, more deportations and tax relief.',
            source: 'Press release on his vote, July 3, 2025',
          },
          massie: {
            answer: 'B',
            why:
              'Massie called the bill a "debt bomb ticking": it raised the government\'s borrowing limit by trillions of dollars. ' +
              'He was one of only two Republicans to vote against the final version in the House, putting him at odds with the president and nearly his whole party.',
            source: 'Remarks reported by The Hill, May 22, 2025, and House vote, July 3, 2025',
          },
          withers: {
            answer: 'C',
            why:
              'On the day it became law, Withers wrote that with its cuts to Medicaid and food aid, "things are about to get more expensive, more dire, and more downright annoying." ' +
              'When conservatives floated a second bill, he called it "the last bill, but worse," one that would "make America worse for lower income Americans and students."',
            source: 'Substack, "Big, Ugly, and Becoming the Law," July 4, 2025, and "do we really need a sequel to this," Aug. 20, 2025',
          },
        },
      },
      {
        title: 'Liberation Day',
        prompt:
          'The president announces steep taxes on goods from abroad, even from close allies like Canada, to bring factories home. Stock markets plunge and prices start to rise. What should happen now?',
        options: [
          { k: 'A', text: 'Make Congress vote. Tariffs are taxes on Americans, and only Congress can raise taxes' },
          { k: 'B', text: 'Admit it was a mistake. The whole rollout is a fiasco' },
          { k: 'C', text: 'Hold steady. Bringing jobs home is worth some short-term pain, so don\'t panic' },
        ],
        rulings: {
          gill: {
            answer: 'C',
            why:
              'Gill argued that factory jobs had been moving overseas for decades and that bringing them home was worth some turbulence. Trump had warned of "short-term economic disruptions," he told listeners, and his advice was "don\'t panic." ' +
              'When Canada hit back with its own tariffs, he pointed out that its whole economy is smaller than Texas\'s.',
            source: 'Radio interview on the tariffs (2025) and posts on X',
          },
          massie: {
            answer: 'A',
            why:
              '"Tariffs are a tax on American consumers," Massie said. When House leaders used procedural tricks to block votes on the president\'s tariff emergencies, he called it a "total and complete retreat of our constitutional duty to vote on taxes." ' +
              'In February 2026 he joined Democrats to defeat the maneuver, and the House voted to end the emergency behind the tariffs on Canada.',
            source: 'Remarks, Sept. 2025, and House votes of Feb. 10–11, 2026',
          },
          withers: {
            answer: 'B',
            why:
              'As the "Liberation Day" tariffs sent markets tumbling in April 2025, Withers covered them in back-to-back newsletters, the second titled "The Trump Tariff Fiasco." ' +
              'He treated them not as a bold plan with growing pains but as a blunder.',
            source: 'Substack, "Liberation Day Tariffs" and "The Trump Tariff Fiasco," Apr. 11 and 14, 2025',
          },
        },
      },
    ],
  },
  // ---- Side 2 ----
  {
    edition: 'America',
    tagline: 'Two founders and a president. Three hard questions. One empty seat.',
    panel: [
      { id: 'jefferson', seat: 'left' },
      { id: 'washington', seat: 'back' },
      { id: 'trump', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Allies',
        prompt:
          'Your country has defense treaties with several allies. Some of them now face powerful enemies and expect you to stand by them. What should you do?',
        options: [
          { k: 'A', text: "Stay neutral. Steer clear of permanent alliances that drag you into other nations' wars" },
          { k: 'B', text: 'Keep your word. A treaty binds the whole nation, whoever is in charge' },
          { k: 'C', text: 'Protect allies who pay their fair share for their own defense, and make the rest pay up' },
        ],
        rulings: {
          washington: {
            answer: 'A',
            why:
              'When Britain and France went to war in 1793, Washington declared the United States neutral, though France had helped win American independence. In his Farewell Address he advised: "It is our true policy to steer clear of permanent alliances with any portion of the foreign world."',
            source: 'Neutrality Proclamation, April 22, 1793; Farewell Address (1796)',
          },
          jefferson: {
            answer: 'B',
            why:
              'In the same crisis, Jefferson argued that America\'s treaties with France still held even after the French overthrew their king. They were not treaties with one ruler, he wrote, but "between the two nations," and a nation does not get to drop its promises when they become inconvenient.',
            source: 'Opinion on the French Treaties, April 28, 1793',
          },
          trump: {
            answer: 'C',
            why:
              'Trump repeatedly told NATO allies to spend more on their own defense. In 2024 he said that if a member did not pay, he would not protect it, and would even encourage Russia "to do whatever the hell they want."',
            source: 'Rally in Conway, S.C., Feb. 10, 2024',
          },
        },
      },
      {
        title: 'The Officials',
        prompt:
          'A new leader takes office. Thousands of government posts are held by officials from the other side, and some are quietly working against the new government. What should the leader do?',
        options: [
          { k: 'A', text: 'Make officials easy to fire, so the government carries out what the voters chose' },
          { k: 'B', text: 'Appoint only the best-qualified people, never friends or relatives, and leave honest officials alone' },
          { k: 'C', text: 'Replace some of them, so both sides share in government, but keep those who do their jobs well' },
        ],
        rulings: {
          washington: {
            answer: 'B',
            why:
              'Washington chose officials for their fitness for the job. When his own nephew asked him for a federal post, he refused: as president, he wrote, his appointments had to be beyond reproach and could not be swayed by family or friendship.',
            source: 'Letter to Bushrod Washington, July 27, 1789',
          },
          jefferson: {
            answer: 'C',
            why:
              'Jefferson took office to find nearly every federal post held by his opponents. He replaced some, so his supporters had a fair share, but left alone those who did their jobs honestly. Vacancies were rare, he complained: "those by death are few; by resignation none."',
            source: 'Letter to the New Haven merchants, July 12, 1801',
          },
          trump: {
            answer: 'A',
            why:
              'Trump promised to "drain the swamp." In 2020 he ordered a new class of federal jobs, "Schedule F," stripping job protections from career officials so they could be fired more easily. He revived it on his first day back in office in 2025.',
            source: 'Executive Order 13957, Oct. 21, 2020; Executive Order of Jan. 20, 2025',
          },
        },
      },
      {
        title: 'Farms or Factories',
        prompt:
          'Your young country is mostly small family farms. Investors want to build big factories and trading ports. What should the government encourage?',
        options: [
          { k: 'A', text: 'Stay a nation of independent small farmers, and buy manufactured goods from abroad' },
          { k: 'B', text: 'Tax imported goods heavily, so factories move home and other nations offer better deals' },
          { k: 'C', text: 'Encourage the home industries you need for defense and essentials, so you never depend on others for them' },
        ],
        rulings: {
          jefferson: {
            answer: 'A',
            why:
              '"Those who labour in the earth are the chosen people of God," Jefferson wrote. Farmers who own their land depend on no boss, and so make free, honest citizens. Factory work breeds dependence. "Let our work-shops remain in Europe."',
            source: 'Notes on the State of Virginia (1785), Query XIX',
          },
          washington: {
            answer: 'C',
            why:
              'In his first annual message, Washington told Congress that a free people\'s safety requires them to "promote such manufactories as tend to render them independent of others for essential, particularly military, supplies." He wore a suit of American-made cloth to his inauguration.',
            source: 'First Annual Message to Congress, Jan. 8, 1790',
          },
          trump: {
            answer: 'B',
            why:
              '"I am a Tariff Man," Trump wrote in 2018. In his first term he taxed imported steel, aluminum and hundreds of billions of dollars of Chinese goods, and in his second he raised tariffs on nearly every country, arguing they would bring factories home and force better deals.',
            source: 'Post on Twitter, Dec. 4, 2018; "Liberation Day" tariffs, April 2, 2025',
          },
        },
      },
    ],
  },
  // ---- Side 3 ----
  {
    edition: 'Campus',
    tagline: 'One folding table. Three hard questions. One empty seat.',
    panel: [
      { id: 'mill', seat: 'left' },
      { id: 'socrates', seat: 'back' },
      { id: 'kirk', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Folding Table',
        prompt:
          'You set up a folding table in the middle of a college quad. Within minutes a crowd forms, and a furious student pushes to the front, phone held high to film you. How do you run your table?',
        options: [
          { k: 'A', text: 'Put your boldest claim on a sign and invite anyone who disagrees to the front of the line' },
          { k: 'B', text: "Don't argue your own view. Keep asking questions until you both see what neither of you knows" },
          { k: 'C', text: 'Ask him to make the strongest case against you. If you only know your own side, you barely know that' },
        ],
        rulings: {
          mill: {
            answer: 'C',
            why:
              '"He who knows only his own side of the case knows little of that," wrote Mill. You must hear the opposing arguments "from persons who actually believe them" and defend them in earnest, or your own beliefs become "dead dogma."',
            source: 'On Liberty, chapter 2 (1859)',
          },
          socrates: {
            answer: 'B',
            why:
              'Socrates questioned the people of Athens one by one about justice, courage and piety, and nearly always showed that they didn\'t know what they claimed to. He concluded he was wiser only in one way: "I do not think I know what I do not know."',
            source: 'Plato, Apology 21b–23b',
          },
          kirk: {
            answer: 'A',
            why:
              'Kirk\'s "Prove Me Wrong" tables put a provocative claim on a sign in the middle of campus. He told students who disagreed to come to the front of the line, and argued with them on camera. Millions watched the clips.',
            source: 'His "Prove Me Wrong" campus tour (2010s–2025)',
          },
        },
      },
      {
        title: 'The Tuition Bill',
        prompt:
          'An 18-year-old has been accepted to a famous university. It will cost $100,000 in loans. Her parents ask what she should do.',
        options: [
          { k: 'A', text: "Go. A university's job is to make her a thoughtful human being, and a better worker follows" },
          { k: 'B', text: "Skip it. Learn a trade, get a job, and don't pay to be lectured into debt" },
          { k: 'C', text: 'Be wary of anyone who sells wisdom for a fee. The best education is free, in conversation' },
        ],
        rulings: {
          mill: {
            answer: 'A',
            why:
              '"Men are men before they are lawyers, or physicians, or merchants, or manufacturers," Mill told students in Scotland, "and if you make them capable and sensible men, they will make themselves capable and sensible lawyers or physicians." A university should cultivate the whole person, not train for a job.',
            source: 'Inaugural Address at the University of St Andrews (1867)',
          },
          socrates: {
            answer: 'C',
            why:
              "Socrates pointedly refused to charge for his teaching, unlike the traveling sophists who sold lessons in wisdom for high fees. He talked with anyone in the marketplace, rich or poor, and called his own poverty proof that he taught for the city's good, not for money.",
            source: 'Plato, Apology 19d–20c and 31b–c',
          },
          kirk: {
            answer: 'B',
            why:
              'In The College Scam, Kirk argued that universities were "bankrupting and brainwashing" young Americans, and urged many of them to skip the four-year degree for a trade school, an apprenticeship or a job, and to find mentors instead of professors.',
            source: 'The College Scam (2022)',
          },
        },
      },
      {
        title: 'The Life Plan',
        prompt:
          'A 22-year-old graduate tells you he feels lost. He has no idea what to do with his life, and asks for one piece of advice.',
        options: [
          { k: 'A', text: "Care for your soul before your career. Excellence doesn't come from wealth; wealth comes from excellence" },
          { k: 'B', text: 'Design your own life. Your own way of living is best, not because it is perfect, but because it is yours' },
          { k: 'C', text: "Get married, have children and build something that lasts. You won't regret it" },
        ],
        rulings: {
          mill: {
            answer: 'B',
            why:
              '"If a person possesses any tolerable amount of common sense and experience, his own mode of laying out his existence is the best," Mill wrote, "not because it is the best in itself, but because it is his own mode." Society needs "experiments of living."',
            source: 'On Liberty, chapter 3 (1859)',
          },
          socrates: {
            answer: 'A',
            why:
              'At his trial Socrates said his whole mission was to persuade the young and old "not to care for your body or your wealth" before "the best possible state of your soul," because "wealth does not bring about excellence, but excellence makes wealth and everything else good."',
            source: 'Plato, Apology 30a–b',
          },
          kirk: {
            answer: 'C',
            why:
              '"Get married. Have children. Build a legacy. Pass down your values. Pursue the eternal," Kirk posted. He told young people again and again that family was the path to real joy, and that more people "should get married young and have more kids than they can afford."',
            source: 'Posts on X (2024 and July 2025)',
          },
        },
      },
    ],
  },
  // ---- Side 4 ----
  {
    edition: 'Cold War',
    tagline: 'Three players of the great game. Three hard questions. One empty seat.',
    panel: [
      { id: 'kissinger', seat: 'left' },
      { id: 'putin', seat: 'back' },
      { id: 'gorbachev', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Arms Race',
        prompt:
          'Two rival great powers are locked in an arms race, each building more weapons because it fears the other. You lead one of them. What should you do?',
        options: [
          { k: 'A', text: 'Make bold cuts and propose scrapping whole classes of weapons, to break the cycle of fear' },
          { k: 'B', text: 'Negotiate with every rival at once, so they compete to deal with you and the balance holds' },
          { k: 'C', text: 'Build new weapons no one else has, and make your rivals treat you as an equal' },
        ],
        rulings: {
          kissinger: {
            answer: 'B',
            why:
              "Kissinger's secret trip to Beijing in 1971 opened ties with China just as he was negotiating arms limits with the Soviet Union. With each communist giant worried about the other's dealings with Washington, the U.S. could bargain with both: the key, he believed, to a stable balance.",
            source: 'White House Years (1979); the SALT I agreements, 1972',
          },
          putin: {
            answer: 'C',
            why:
              'In a 2018 speech Putin unveiled new nuclear weapons, including a cruise missile he said had unlimited range and hypersonic missiles no defense could stop. No one had wanted to listen to Russia, he told the West: "So listen now."',
            source: 'Address to the Federal Assembly, March 1, 2018',
          },
          gorbachev: {
            answer: 'A',
            why:
              'In 1986 Gorbachev proposed abolishing all nuclear weapons by the year 2000. The next year he signed the INF Treaty, which destroyed an entire class of missiles, and in 1988 he announced at the United Nations that he would cut the Soviet army by half a million men without waiting for the West to match it.',
            source: 'Statement of Jan. 15, 1986; Address to the UN General Assembly, Dec. 7, 1988',
          },
        },
      },
      {
        title: 'The Neighbors',
        prompt:
          'Countries along your border, which your country once ruled, now want to join a rival military alliance. What should you do?',
        options: [
          { k: 'A', text: 'Stop it, by force if necessary: their joining is a direct threat to your security' },
          { k: 'B', text: 'Push for a neutral middle: let them be free and prosperous, but in no alliance, a bridge rather than an outpost' },
          { k: 'C', text: 'Let them choose freely; every nation has the right to its own path' },
        ],
        rulings: {
          kissinger: {
            answer: 'B',
            why:
              'In 2014 Kissinger argued that Ukraine should not join NATO. It should be free to choose its government and trade with Europe, but serve as "a bridge" between Russia and the West, neutral like Finland, rather than "either side\'s outpost against the other." After Russia\'s full invasion in 2022, he changed his mind and said Ukraine\'s membership had become the right outcome.',
            source: '"How the Ukraine crisis ends," Washington Post, March 5, 2014',
          },
          putin: {
            answer: 'A',
            why:
              'Putin has long called NATO\'s eastward expansion a threat to Russia itself. When he launched the full-scale invasion of Ukraine in 2022, he named NATO\'s advance toward Russia\'s borders as a central reason, alongside his claim that Russians and Ukrainians are "one people."',
            source: 'Address of Feb. 24, 2022; "On the Historical Unity of Russians and Ukrainians," July 12, 2021',
          },
          gorbachev: {
            answer: 'C',
            why:
              'In 1988 Gorbachev told the United Nations that "freedom of choice is a universal principle" that should allow no exceptions. The next year, as one Eastern European country after another threw off communist rule, he refused to send in Soviet troops.',
            source: 'Address to the UN General Assembly, Dec. 7, 1988',
          },
        },
      },
      {
        title: 'The Uprising',
        prompt:
          'A friendly government abroad faces a huge popular uprising. Its ruler is brutal, but he has been your loyal ally for years. What should you do?',
        options: [
          { k: 'A', text: 'Stand by him quietly: abandon an ally in a crisis, and no other ally will trust you again' },
          { k: 'B', text: 'Stand aside. Let his own people decide his fate, even if he falls' },
          { k: 'C', text: 'Send your own forces to keep him in power: governments must not be overthrown by the street' },
        ],
        rulings: {
          kissinger: {
            answer: 'A',
            why:
              "In 1971, when Pakistan's military ruler launched mass killings to crush an uprising in what became Bangladesh, Kissinger and Nixon kept backing him, overriding their own diplomats' protests. Pakistan was their secret channel to China, and Kissinger argued that allies abandoned in a crisis stop trusting you.",
            source: 'White House Years (1979); the "Blood Telegram," April 6, 1971',
          },
          putin: {
            answer: 'C',
            why:
              'When Syria\'s ruler Bashar al-Assad was losing a long civil war, Putin sent Russian warplanes in 2015 to save him, telling the UN it was "an enormous mistake" to refuse to cooperate with Syria\'s government. In 2022 he also sent troops to help Kazakhstan\'s government put down unrest.',
            source: 'Address to the UN General Assembly, Sept. 28, 2015',
          },
          gorbachev: {
            answer: 'B',
            why:
              'In October 1989, as crowds filled the streets of East Germany, Gorbachev visited its hard-line leader and warned, in words that became famous, that life punishes those who come too late. He kept Soviet troops in their barracks; within weeks the Berlin Wall fell.',
            source: 'Visit to East Berlin, Oct. 6–7, 1989',
          },
        },
      },
    ],
  },
  // ---- Side 5 ----
  {
    edition: 'Rust Belt',
    tagline: 'One mill town. Three hard questions. One empty seat.',
    panel: [
      { id: 'hayek', seat: 'left' },
      { id: 'vance', seat: 'back' },
      { id: 'debs', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Mill Moves South',
        prompt:
          'The steel mill that built your Ohio town, open since 1900, announces it is moving to Mexico, where wages are a fraction of yours. Two thousand jobs go with it. What should the country do?',
        options: [
          { k: 'A', text: 'Let the workers take the mill over and run it themselves. Why should owners who never touch the tools own them?' },
          { k: 'B', text: 'Let it go. Guaranteeing people their old jobs only makes everyone else less secure' },
          { k: 'C', text: 'Put tariffs on foreign steel until it pays to make it here again. Cheap labor is a crutch' },
        ],
        rulings: {
          hayek: {
            answer: 'B',
            why:
              'Hayek warned that guaranteeing particular people their jobs and incomes backfires: "The more we try to provide full security by interfering with the market system, the greater the insecurity becomes." Shielding one group, he argued, pushes the risk onto everyone else and blinds the economy to what it should be making.',
            source: 'The Road to Serfdom, chapter 9, "Security and Freedom" (1944)',
          },
          vance: {
            answer: 'C',
            why:
              'Vance argues that globalization was a mistake. The theory was that rich countries would move up the value chain while poor countries made simpler things, he said, "but I think we got it wrong." Cheap labor "is fundamentally a crutch," he told tech leaders, and he has defended tariffs as the only way to rebuild American manufacturing.',
            source: 'Speech at the American Dynamism Summit (March 2025)',
          },
          debs: {
            answer: 'A',
            why:
              '"Why should the capitalist own the tool that he does not use?" Debs asked a crowd in Iowa. "Why should not the workers own the tool they do use?" He wanted the mills, mines and railroads owned collectively by the people who worked them.',
            source: 'Speech at Davenport, Iowa (1906)',
          },
        },
      },
      {
        title: 'The Disability Check',
        prompt:
          'Your neighbor Ray, 38, has collected disability for a bad back for six years. You often see him fixing cars for cash in his driveway. You work double shifts, and your taxes pay his check. What should change?',
        options: [
          { k: 'A', text: 'Stop blaming Ray. Blame a system where men who do nothing useful get rich while workers barely get by' },
          { k: 'B', text: 'Able-bodied adults on aid should have to work, train or volunteer to keep it' },
          { k: 'C', text: 'Replace the maze of programs with one plain minimum income that nobody falls below, under simple rules for all' },
        ],
        rulings: {
          hayek: {
            answer: 'C',
            why:
              'Surprisingly for a free-market champion, Hayek backed "the assurance of a certain minimum income for everyone, or a sort of floor below which nobody need fall even when he is unable to provide for himself." A uniform floor paid outside the market, he argued, need not threaten freedom. What he opposed was officials managing people\'s lives.',
            source: 'Law, Legislation and Liberty, volume 3 (1979)',
          },
          vance: {
            answer: 'B',
            why:
              'In Hillbilly Elegy, Vance describes a neighbor who was "a lifetime welfare recipient" yet would "blather on about the importance of industriousness" while offering to trade food stamps for cash. As vice president, he cast the tie-breaking Senate vote in July 2025 for a law adding work requirements for able-bodied adults on Medicaid.',
            source: 'Hillbilly Elegy (2016), and the Senate vote of July 1, 2025',
          },
          debs: {
            answer: 'A',
            why:
              '"I am opposed to a social order in which it is possible for one man who does absolutely nothing that is useful to amass a fortune of hundreds of millions of dollars," Debs told a crowd, "while millions of men and women who work all the days of their lives secure barely enough for a wretched existence."',
            source: 'Speech at Canton, Ohio (1918)',
          },
        },
      },
      {
        title: 'The Town Charter',
        prompt:
          'With the mill gone, your town is rewriting its charter to win back young families. Three proposals for how the town should vote reach the floor of a packed meeting. Which one do you back?',
        options: [
          { k: 'A', text: 'A town senate chosen by citizens once in their lives, at 45, from their own age group, for a single 15-year term' },
          { k: 'B', text: 'Give every child a vote, cast by their parents until the child turns 18' },
          { k: 'C', text: 'One person, one vote, for every man and woman, and let the people vote directly on the biggest questions' },
        ],
        rulings: {
          hayek: {
            answer: 'A',
            why:
              "Hayek's model constitution has a law-making assembly whose members are elected at 45 by people their own age, each generation voting only once, and who serve one 15-year term with no re-election. Freed from campaigning, he hoped, they would make general rules instead of buying votes with favors.",
            source: 'Law, Legislation and Liberty, volume 3, chapter 17 (1979)',
          },
          vance: {
            answer: 'B',
            why:
              '"Let\'s give votes to all children in this country," Vance said in 2021, "but let\'s give control over those votes to the parents of the children," so that parents would have more say than people without children. When the speech resurfaced in 2024, he called it a thought experiment, not a policy proposal.',
            source: 'Speech to the Intercollegiate Studies Institute (2021)',
          },
          debs: {
            answer: 'C',
            why:
              '"There was never a time in my life when I was opposed to the equal suffrage of the sexes," Debs wrote. In 1912 he ran for president on a Socialist platform that demanded votes for women and the initiative, referendum and recall, so that citizens could make and unmake laws directly.',
            source: 'Debs on Susan B. Anthony (1909), and the Socialist Party platform of 1912',
          },
        },
      },
    ],
  },
  // ---- Side 6 ----
  {
    edition: 'Glow-Up',
    tagline: 'Three life coaches. Three hard questions. One empty seat.',
    panel: [
      { id: 'wollstonecraft', seat: 'left' },
      { id: 'gaines', seat: 'back' },
      { id: 'epicurus', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Glow-Up',
        prompt:
          "A shy 19-year-old says he's tired of being ignored. He wants a total transformation in one year. What should he work on?",
        options: [
          { k: 'A', text: 'Money, muscles and status. Become a high-value man, and everything else follows' },
          { k: 'B', text: "Strength of body and mind together, so that he can stand on his own and needs no one's approval" },
          { k: 'C', text: "Wanting less. To make a man rich, don't add to his money; take away from his desires" },
        ],
        rulings: {
          wollstonecraft: {
            answer: 'B',
            why:
              '"The most perfect education," Wollstonecraft wrote, "is such an exercise of the understanding as is best calculated to strengthen the body and form the heart," so that a person forms habits of virtue that "render it independent." She thought both sexes were ruined by living for others\' admiration.',
            source: 'A Vindication of the Rights of Woman, chapter 2 (1792)',
          },
          gaines: {
            answer: 'A',
            why:
              'Fresh & Fit built its audience by telling young men to make themselves "high-value": earn money, build muscle, dress well and raise their status, because, the hosts argue, that is what women and the world respond to.',
            source: 'Fresh & Fit (podcast)',
          },
          epicurus: {
            answer: 'C',
            why:
              '"If you wish to make Pythocles rich," Epicurus advised, "do not add to his money, but subtract from his desires." He lived on bread, water and a little cheese, and taught that a calm mind and good friends matter more than any status.',
            source: 'Fragment preserved by Stobaeus, and Letter to Menoeceus',
          },
        },
      },
      {
        title: 'The Second Wife',
        prompt:
          'A rich friend tells you he has decided to take several wives. His girlfriend, he says, will just have to accept it. He wants your blessing.',
        options: [
          { k: 'A', text: 'Talk him out of the whole chase. More romance only means more turmoil for a peaceful mind' },
          { k: 'B', text: 'Give it. If he can provide for them, a man should be free to build the family he wants' },
          { k: 'C', text: 'Refuse. A marriage should be a friendship between equals, not a man collecting women' },
        ],
        rulings: {
          wollstonecraft: {
            answer: 'C',
            why:
              'Wollstonecraft wanted marriage built on friendship, which she called "the most sublime of all affections, because it is founded on principle, and cemented by time." Of women she wrote: "I do not wish them to have power over men; but over themselves."',
            source: 'A Vindication of the Rights of Woman (1792)',
          },
          gaines: {
            answer: 'B',
            why:
              'In Louis Theroux\'s documentary, Gaines described his relationship as "one-way monogamy," in which he may see other women but his girlfriend may not, and said he planned to take multiple wives in the future.',
            source: 'Louis Theroux: Inside the Manosphere (Netflix, 2026)',
          },
          epicurus: {
            answer: 'A',
            why:
              'Epicurus warned that passionate love brings far more pain than pleasure: "Sexual intercourse has never done a man good, and he is lucky if it has not harmed him." The wise man, his followers reported, would rarely marry at all, and would put friendship above romance.',
            source: 'Vatican Sayings 51, and Diogenes Laertius, Lives X.118–119',
          },
        },
      },
      {
        title: 'The Academy',
        prompt:
          'You are opening a school of philosophy in a beautiful old house with a garden. Your first decision: who gets to study there?',
        options: [
          { k: 'A', text: 'Everyone, educated side by side on exactly the same terms. Reason has no sex' },
          { k: 'B', text: 'Anyone who wants to live wisely: women, servants, anyone. Friendship is for all' },
          { k: 'C', text: "Men. Men and women aren't equal, and pretending they are only hurts men" },
        ],
        rulings: {
          wollstonecraft: {
            answer: 'A',
            why:
              'Wollstonecraft proposed free national day schools where "boys and girls, the rich and poor, should meet together" and be taught the same subjects. Women only seemed less rational, she argued, because they had been denied the same education.',
            source: 'A Vindication of the Rights of Woman, chapter 12 (1792)',
          },
          gaines: {
            answer: 'C',
            why:
              "In his book and the campus talks named after it, Gaines argued that women already benefit unfairly at men's expense, and that men and women are not equal.",
            source: 'Why Women Deserve Less (2023) and his campus tour, as reported by the SPLC',
          },
          epicurus: {
            answer: 'B',
            why:
              "Unlike almost every school in ancient Athens, Epicurus's Garden welcomed women, including the philosophers Leontion and Themista, and even enslaved people such as his student Mys. What mattered was the shared pursuit of a calm and happy life among friends.",
            source: 'Diogenes Laertius, Lives of the Eminent Philosophers, book X',
          },
        },
      },
    ],
  },
  // ---- Side 7 ----
  {
    edition: 'Tycoons',
    tagline: 'Two tycoons and a spinning wheel. Three hard questions. One empty seat.',
    panel: [
      { id: 'carnegie', seat: 'left' },
      { id: 'ford', seat: 'back' },
      { id: 'gandhi', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Billionaire',
        prompt:
          'You have built a giant company and made an enormous fortune. What should you do with it?',
        options: [
          { k: 'A', text: 'Keep it working: put it back into the business, pay higher wages and cut prices' },
          { k: 'B', text: 'Live simply, and hold the rest as a trustee for society, to be used for the good of all' },
          { k: 'C', text: 'Give it away during your life, to things like libraries that help people help themselves' },
        ],
        rulings: {
          carnegie: {
            answer: 'C',
            why:
              '"The man who dies thus rich dies disgraced," Carnegie wrote. The rich should give away their fortunes in their own lifetimes, but not as handouts, which he thought did more harm than good. He paid for more than 2,500 public libraries, because they helped people who wanted to rise.',
            source: '"Wealth" (The Gospel of Wealth), 1889',
          },
          ford: {
            answer: 'A',
            why:
              "Ford had little time for charity, which he thought made people dependent. Profits, he believed, should go back into the business, to make better products more cheaply and to pay workers well. In 1914 he doubled his workers' pay to $5 a day, and he kept cutting the price of the Model T.",
            source: 'My Life and Work (1922)',
          },
          gandhi: {
            answer: 'B',
            why:
              'Gandhi didn\'t ask the rich to give up their property, but to act as its trustees. "What belongs to me is the right to an honourable livelihood," he wrote; the rest of a person\'s wealth "belongs to the community and must be used for the welfare of the community."',
            source: 'Harijan, June 3, 1939',
          },
        },
      },
      {
        title: 'The Strike',
        prompt:
          'Workers at a big factory go on strike for higher pay. The owners could hire replacements. What should happen?',
        options: [
          { k: 'A', text: 'Strike peacefully for a fair demand, and let an impartial arbitrator settle it' },
          { k: 'B', text: "Don't deal with the union. Pay workers so well that they never need one" },
          { k: 'C', text: "Respect the strike, and don't bring in replacements. No one should take a striker's job" },
        ],
        rulings: {
          carnegie: {
            answer: 'C',
            why:
              'In 1886 Carnegie wrote that workers had as much right to organize as employers, and that owners should not hire strikebreakers: "Thou shalt not take thy neighbor\'s job." Six years later, at his Homestead steelworks, his partner Henry Clay Frick did just that, and a battle with hired guards left at least ten dead.',
            source: '"Results of the Labor Struggle," The Forum, Aug. 1886',
          },
          ford: {
            answer: 'B',
            why:
              "Ford believed good management made unions unnecessary: high wages and steady work would win workers' loyalty better than any union. For years he refused to recognize the autoworkers' union, and in 1937 his company's security men beat union organizers outside his River Rouge plant.",
            source: 'My Life and Work (1922)',
          },
          gandhi: {
            answer: 'A',
            why:
              'In 1918 Gandhi led a strike of mill workers in Ahmedabad. He made them pledge to stay peaceful and to stick to a fair demand, and when they began to waver he fasted until both sides agreed to arbitration. He urged that disputes between workers and owners always be settled that way.',
            source: 'An Autobiography: The Story of My Experiments with Truth, Part V (1927–29)',
          },
        },
      },
      {
        title: 'The New Machine',
        prompt:
          'A new machine could do the work of thousands of people in your industry. Should it be brought in?',
        options: [
          { k: 'A', text: 'Yes. Competition and progress are hard on some, but best for everyone in the end' },
          { k: 'B', text: "Not if it throws people out of work. Machines should lighten people's work, not replace them" },
          { k: 'C', text: 'Yes, and pass on the savings: cheaper goods and better pay create more jobs than machines destroy' },
        ],
        rulings: {
          carnegie: {
            answer: 'A',
            why:
              'The "law of competition," Carnegie admitted, can be hard on the individual, "but it is best for the race, because it insures the survival of the fittest in every department." The progress it drives, he argued, gives the poor comforts that even the rich once lacked.',
            source: '"Wealth" (The Gospel of Wealth), 1889',
          },
          ford: {
            answer: 'C',
            why:
              "Ford's moving assembly line made cars so cheap that millions could buy them, and his company grew to employ well over 100,000 people. Machines, he argued, free people from drudgery; the savings should go to the public as lower prices and to workers as higher wages, which in turn create more work.",
            source: 'My Life and Work (1922)',
          },
          gandhi: {
            answer: 'B',
            why:
              '"What I object to is the craze for machinery, not machinery as such," Gandhi said. People go on "saving labour" until "thousands are without work and thrown on the open streets to die of starvation." He welcomed machines that lighten people\'s work, like the sewing machine, but not ones that take it away.',
            source: 'Young India, Nov. 13, 1924',
          },
        },
      },
    ],
  },
  // ---- Side 8 ----
  {
    edition: 'War Room',
    tagline: 'Three commanders. Three hard questions. One empty seat.',
    panel: [
      { id: 'macarthur', seat: 'left' },
      { id: 'truman', seat: 'back' },
      { id: 'eisenhower', seat: 'right' },
    ],
    dilemmas: [
      {
        title: 'The Stalemate',
        prompt:
          'Your country is fighting a war on a faraway peninsula. After huge losses on both sides, the front line has stalled. What now?',
        options: [
          { k: 'A', text: 'Go and see it for yourself, then negotiate a truce, backed by the threat of greater force' },
          { k: 'B', text: 'Keep the war limited and hold the line, to avoid setting off a world war' },
          { k: 'C', text: "Widen the war: strike the enemy's bases across the border. There is no substitute for victory" },
        ],
        rulings: {
          macarthur: {
            answer: 'C',
            why:
              '"In war there is no substitute for victory," MacArthur told Congress after Truman fired him. He had wanted to bomb bases in China and blockade its coast; fighting a war without trying to win it, he argued, only wasted soldiers\' lives.',
            source: 'Address to Congress, Apr. 19, 1951',
          },
          truman: {
            answer: 'B',
            why:
              '"We are trying to prevent a third world war," Truman told the nation as he explained why he had fired MacArthur. Carrying the war into China could draw in the Soviet Union; the aim was to stop aggression in Korea, not to start a bigger war.',
            source: 'Radio address, Apr. 11, 1951',
          },
          eisenhower: {
            answer: 'A',
            why:
              '"I shall go to Korea," Eisenhower promised during the 1952 campaign, and he went. As president he pressed for an armistice, while letting it be known that America might use greater force, even atomic weapons, if the talks failed. The fighting stopped in July 1953.',
            source: 'Campaign speech in Detroit, Oct. 24, 1952, and Mandate for Change (1963)',
          },
        },
      },
      {
        title: 'The Defeated Enemy',
        prompt:
          'You have won a terrible war and now occupy the country that started it. How do you make sure it never happens again?',
        options: [
          { k: 'A', text: 'Write into its new constitution that it gives up war and armed forces forever' },
          { k: 'B', text: 'Rebuild its economy with aid, so that it becomes a prosperous partner instead of a desperate enemy' },
          { k: 'C', text: "Make its people see their government's crimes, and record the evidence so no one can deny it later" },
        ],
        rulings: {
          macarthur: {
            answer: 'A',
            why:
              'In charge of occupied Japan, MacArthur gave his staff three principles for a new constitution. One was that war "as a sovereign right of the nation is abolished," and that Japan would never again have an army, navy or air force. It became Article 9, and Japan\'s constitution has never been amended.',
            source: 'The "MacArthur Notes," Feb. 3, 1946',
          },
          truman: {
            answer: 'B',
            why:
              '"The seeds of totalitarian regimes are nurtured by misery and want," Truman told Congress. He backed the Marshall Plan, which sent billions of dollars to rebuild Western Europe, the western zones of Germany included, so that hunger and despair would not breed another tyranny.',
            source: 'Address to Congress, Mar. 12, 1947, and message on the Marshall Plan, Dec. 19, 1947',
          },
          eisenhower: {
            answer: 'C',
            why:
              'After seeing a newly liberated concentration camp in April 1945, Eisenhower wrote that he had gone there to be able "to give first-hand evidence of these things if ever, in the future, there develops a tendency to charge these allegations merely to propaganda." He brought in reporters and members of Congress to see the camps, and German civilians were made to walk through them.',
            source: 'Letter to General George C. Marshall, Apr. 15, 1945',
          },
        },
      },
      {
        title: 'The Super Bomb',
        prompt:
          'Scientists say they can build a bomb hundreds of times more powerful than the one that destroyed Hiroshima. Your rival may be building one too. What should you do?',
        options: [
          { k: 'A', text: "Build it. If your rival has one and you don't, you are at its mercy" },
          { k: 'B', text: 'Work to abolish war itself. Weapons like this have made it suicide for winner and loser alike' },
          { k: 'C', text: 'Turn the atom to peace: share nuclear materials through an international agency, for power and medicine' },
        ],
        rulings: {
          macarthur: {
            answer: 'B',
            why:
              "By 1955 the old soldier had concluded that nuclear weapons had made war useless for settling quarrels, since it would destroy both sides. In a speech that year he argued that abolishing war was no longer a dreamer's fantasy but a practical necessity.",
            source: 'Speech to the American Legion, Los Angeles, Jan. 26, 1955',
          },
          truman: {
            answer: 'A',
            why:
              'In January 1950, months after the Soviet Union tested its first atomic bomb, Truman overruled many of his scientific advisers and announced that work would go ahead on "all forms of atomic weapons, including the so-called hydrogen or super-bomb." He believed America could not let its rival get there first.',
            source: 'Statement on the hydrogen bomb, Jan. 31, 1950',
          },
          eisenhower: {
            answer: 'C',
            why:
              'In his "Atoms for Peace" speech at the United Nations, Eisenhower proposed that nuclear powers give materials to an international agency, to be used for electricity, farming and medicine. The atom, he said, should be put "into the hands of those who will know how to strip its military casing and adapt it to the arts of peace."',
            source: 'Address to the UN General Assembly, Dec. 8, 1953',
          },
        },
      },
    ],
  },
];
