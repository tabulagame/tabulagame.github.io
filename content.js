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
  },
};

const DAYS = [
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
];
