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
];
