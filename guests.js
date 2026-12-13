'use strict';

/*
  MYSTERY GUEST content.
  A silhouetted thinker sits across the table. The player has 10 suspects and asks Yes/No questions.

  QUESTIONS: the shared question bank, grouped into tabs. `date: true` marks a timeline question
  (when they were born or died). A player may ask only one of those per guest.

  GUESTS: one per day. `mystery` is a THINKERS id. `suspects` lists all 10 cards (the mystery included).
  `answers` gives the mystery's answer to every question:
    'y' yes, 'n' no, 's' "I never spoke on that" (free: it doesn't count as a question).
  Each answer carries a short note, shown only after the guest is revealed, so rulings stay defensible.

  Rules: the mystery must not sit at that day's main table, most suspects come from the mystery's
  era or school with a couple of outliers, and the mystery's silhouette must not give them away.
  Run `node tools/check_guests.js` after editing.
*/

const GUEST_TABS = [
  { id: 'times', name: 'The Times', short: 'Times' },
  { id: 'life', name: 'The Life', short: 'Life' },
  { id: 'good', name: 'The Good', short: 'Good' },
  { id: 'state', name: 'The State', short: 'State' },
  { id: 'soul', name: 'The Soul', short: 'Soul' },
];

const QUESTIONS = [
  // The Times
  { id: 'bce', tab: 'times', date: true, q: 'Were you born before the year 1 (BCE)?' },
  { id: 'pre1500', tab: 'times', date: true, q: 'Were you born before the year 1500?' },
  { id: 'b1700', tab: 'times', date: true, q: 'Were you born in the 1700s?' },
  { id: 'b1800', tab: 'times', date: true, q: 'Were you born in the 1800s?' },
  { id: 'into1900', tab: 'times', date: true, q: 'Were you still alive in the 1900s?' },
  { id: 'europe', tab: 'times', q: 'Did you spend most of your life in Europe?' },
  { id: 'asia', tab: 'times', q: 'Did you live in Asia?' },
  { id: 'africa', tab: 'times', q: 'Did you live in Africa?' },
  { id: 'americas', tab: 'times', q: 'Did you live in the Americas?' },
  { id: 'age70', tab: 'times', q: 'Did you live past 70?' },
  { id: 'english', tab: 'times', q: 'Was English your first language?' },

  // The Life
  { id: 'ruler', tab: 'life', q: 'Did you rule a nation or hold its highest office?' },
  { id: 'soldier', tab: 'life', q: 'Did you command an army or fight as a soldier?' },
  { id: 'prison', tab: 'life', q: 'Were you ever imprisoned?' },
  { id: 'teacher', tab: 'life', q: 'Did you earn your living as a teacher or professor?' },
  { id: 'lawyer', tab: 'life', q: 'Did you work as a lawyer?' },
  { id: 'married', tab: 'life', q: 'Did you marry?' },
  { id: 'children', tab: 'life', q: 'Did you have children?' },
  { id: 'wealth', tab: 'life', q: 'Were you born into a rich or powerful family?' },
  { id: 'violent', tab: 'life', q: 'Did you die a violent death?' },
  { id: 'book', tab: 'life', q: 'Did you write a book that is still widely read?' },

  // The Good
  { id: 'lie', tab: 'good', q: 'Is lying ever the right thing to do?' },
  { id: 'conseq', tab: 'good', q: 'Should we judge actions by their consequences?' },
  { id: 'pleasure', tab: 'good', q: 'Is pleasure the highest good?' },
  { id: 'animals', tab: 'good', q: 'Do animals deserve moral concern for their own sake?' },
  { id: 'meat', tab: 'good', q: 'Is it wrong to eat meat?' },
  { id: 'alcohol', tab: 'good', q: 'Is drinking alcohol wrong?' },
  { id: 'onelaw', tab: 'good', q: 'Is there one moral law that binds everyone?' },
  { id: 'forgive', tab: 'good', q: 'Should you forgive those who wrong you?' },
  { id: 'duty', tab: 'good', q: 'Must you do your duty even when it costs you dearly?' },
  { id: 'simple', tab: 'good', q: 'Should you live simply and own little?' },

  // The State
  { id: 'democracy', tab: 'state', q: 'Is democracy the best form of government?' },
  { id: 'rebel', tab: 'state', q: 'Is it ever right to defy your government?' },
  { id: 'league', tab: 'state', q: 'Should nations join together in a league to keep the peace?' },
  { id: 'markets', tab: 'state', q: 'Should trade and markets be left free?' },
  { id: 'execution', tab: 'state', q: 'Is the death penalty ever just?' },
  { id: 'women', tab: 'state', q: 'Should women have the same rights as men?' },
  { id: 'church', tab: 'state', q: 'Should government stay out of religion?' },
  { id: 'slavery', tab: 'state', q: 'Is slavery wrong?' },
  { id: 'colonies', tab: 'state', q: 'Is it right for a nation to rule colonies abroad?' },
  { id: 'cosmo', tab: 'state', q: 'Are all people citizens of one world?' },

  // The Soul
  { id: 'god', tab: 'soul', q: 'Does God, or do the gods, exist?' },
  { id: 'proof', tab: 'soul', q: 'Can reason alone prove that God exists?' },
  { id: 'afterlife', tab: 'soul', q: 'Does your soul live on after death?' },
  { id: 'goodnature', tab: 'soul', q: 'Are people good by nature?' },
  { id: 'experience', tab: 'soul', q: 'Does all knowledge come from experience?' },
  { id: 'passions', tab: 'soul', q: 'Should reason rule over your passions?' },
  { id: 'pray', tab: 'soul', q: 'Should we pray?' },
  { id: 'suffering', tab: 'soul', q: 'Can suffering make us better?' },
  { id: 'fear', tab: 'soul', q: 'Should we fear death?' },
  { id: 'stars', tab: 'soul', q: 'Does the night sky fill you with awe?' },
];

const GUESTS = [
  /* ---------- No. 1 · Sun Dec 13 2026 (main table: Bentham, Burke, Wollstonecraft) ---------- */
  {
    mystery: 'kant',
    suspects: ['kant', 'hume', 'locke', 'hobbes', 'rousseau', 'descartes', 'spinoza', 'mill', 'marx', 'confucius'],
    answers: {
      bce: ['n', 'Born in 1724.'],
      pre1500: ['n', 'Born in 1724.'],
      b1700: ['y', 'Born on 22 April 1724 in Königsberg, Prussia.'],
      b1800: ['n', 'Born in 1724.'],
      into1900: ['n', 'Died in 1804.'],
      europe: ['y', 'Famously never travelled more than a few dozen miles from Königsberg, his home city.'],
      asia: ['n', 'Lived his whole life in East Prussia.'],
      africa: ['n', 'Lived his whole life in East Prussia.'],
      americas: ['n', 'Lived his whole life in East Prussia.'],
      age70: ['y', 'Died at 79, in 1804.'],
      english: ['n', 'Wrote and lectured in German (and some Latin).'],

      ruler: ['n', 'A university scholar all his life.'],
      soldier: ['n', 'Never served.'],
      prison: ['n', 'Never imprisoned, though in 1794 the king ordered him to stop writing about religion.'],
      teacher: ['y', 'Taught at the University of Königsberg for over 40 years, as a full professor from 1770.'],
      lawyer: ['n', 'A philosopher, not a lawyer.'],
      married: ['n', 'Never married.'],
      children: ['n', 'Had no children.'],
      wealth: ['n', 'The son of a harness maker, raised in modest circumstances.'],
      violent: ['n', 'Died of old age at home in 1804.'],
      book: ['y', 'Critique of Pure Reason (1781) and Groundwork of the Metaphysics of Morals (1785).'],

      lie: ['n', 'Held that you may not lie even to a murderer asking where your friend is hiding. Source: On a Supposed Right to Lie (1797).'],
      conseq: ['n', 'A good will is good in itself, not because of what it achieves. Source: Groundwork, Section 1.'],
      pleasure: ['n', 'Acting from inclination or for pleasure has no moral worth; only acting from duty does. Source: Groundwork.'],
      animals: ['n', 'Duties toward animals are really duties to ourselves: cruelty to animals is wrong because it hardens us toward people. Source: Lectures on Ethics.'],
      meat: ['s', 'Never argued that eating meat is wrong.'],
      alcohol: ['n', 'Moderate wine at dinner livens good company; only drunkenness is a vice. Source: Anthropology from a Pragmatic Point of View (1798).'],
      onelaw: ['y', 'The categorical imperative binds every rational being. Source: Groundwork.'],
      forgive: ['y', 'Being forgiving (placability) is a duty of virtue; revenge is not ours to take. Source: Metaphysics of Morals (1797).'],
      duty: ['y', 'Duty must be done even at great personal cost. Source: Critique of Practical Reason (1788).'],
      simple: ['s', 'Lived frugally and by strict routine, but never preached owning little.'],

      democracy: ['n', 'Favoured a republic with separated powers, and called direct democracy "necessarily a despotism". Source: Perpetual Peace (1795).'],
      rebel: ['n', 'Denied any right of rebellion, even against an unjust ruler; people may only protest through free speech. Source: Metaphysics of Morals.'],
      league: ['y', 'Proposed a federation of free states to end war. Source: Perpetual Peace.'],
      markets: ['s', 'Praised the "spirit of commerce" for keeping peace, but never took a side on market policy.'],
      execution: ['y', 'Held that a murderer must die; even a society about to dissolve should first execute its last murderer. Source: Metaphysics of Morals.'],
      women: ['n', 'Counted women as "passive citizens" without the right to vote. Source: Metaphysics of Morals.'],
      church: ['y', 'Argued that a ruler harms his people by dictating their religious beliefs. Source: What Is Enlightenment? (1784).'],
      slavery: ['y', 'No one can be owned, or sign themselves into slavery, since that would make a person a thing. Source: Metaphysics of Morals. His lectures on race contained ugly claims, though.'],
      colonies: ['n', 'Condemned the European conquest of America, Africa and the East Indies as injustice. Source: Perpetual Peace.'],
      cosmo: ['y', 'Defended a "cosmopolitan right" belonging to every person as a citizen of the world. Source: Perpetual Peace.'],

      god: ['y', 'Belief in God is a necessary "postulate" of moral life, though it can never be proved. Source: Critique of Practical Reason.'],
      proof: ['n', 'Famously argued that every proof of God\'s existence fails. Source: Critique of Pure Reason.'],
      afterlife: ['y', 'The soul\'s immortality is a postulate of practical reason. Source: Critique of Practical Reason.'],
      goodnature: ['n', 'Held that "radical evil", a tendency to put self-love above the moral law, is rooted in human nature. Source: Religion within the Bounds of Bare Reason (1793).'],
      experience: ['n', '"All our knowledge begins with experience, but it does not follow that it all arises from experience." Source: Critique of Pure Reason.'],
      passions: ['y', 'Duty, not feeling, must govern the will. Source: Groundwork.'],
      pray: ['n', 'Called prayer as a means of winning God\'s favour a "superstitious delusion", and avoided church services. Source: Religion within the Bounds of Bare Reason.'],
      suffering: ['s', 'Never argued that suffering improves us.'],
      fear: ['s', 'Never wrote on whether death should be feared.'],
      stars: ['y', '"Two things fill the mind with ever new and increasing admiration and awe: the starry heavens above me and the moral law within me." Source: Critique of Practical Reason.'],
    },
  },

  /* ---------- No. 2 · Mon Dec 14 2026 (main table: Thoreau, Socrates, Arendt) ---------- */
  {
    mystery: 'marcus',
    suspects: ['marcus', 'plato', 'aristotle', 'epicurus', 'diogenes', 'seneca', 'alexander', 'confucius', 'laozi', 'buddha'],
    answers: {
      bce: ['n', 'Born in AD 121.'],
      pre1500: ['y', 'Born in Rome in AD 121.'],
      b1700: ['n', 'Born in AD 121.'],
      b1800: ['n', 'Born in AD 121.'],
      into1900: ['n', 'Died in AD 180.'],
      europe: ['y', 'Lived in Rome and spent his last years fighting on the Danube frontier.'],
      asia: ['n', 'Toured the eastern provinces in 175–176, but never lived there.'],
      africa: ['n', 'Visited Egypt on that tour, but never lived there.'],
      americas: ['n', 'Lived in the Roman world.'],
      age70: ['n', 'Died at 58.'],
      english: ['n', 'Spoke Latin, and wrote his private notebook in Greek.'],

      ruler: ['y', 'Roman emperor from 161 to 180.'],
      soldier: ['y', 'Led Rome\'s armies against Germanic tribes on the Danube for most of the 170s.'],
      prison: ['n', 'Never imprisoned.'],
      teacher: ['n', 'Studied under the great teachers of his day, but never taught for a living.'],
      lawyer: ['n', 'Heard many legal cases as emperor, but never worked as a lawyer.'],
      married: ['y', 'Married Faustina the Younger in 145.'],
      children: ['y', 'Had at least 13 children, including the future emperor Commodus.'],
      wealth: ['y', 'Born into a rich senatorial family, then adopted into the imperial house.'],
      violent: ['n', 'Died of illness, probably plague, on campaign in 180.'],
      book: ['y', 'The Meditations, a private notebook never meant for publication.'],

      lie: ['n', '"If it is not right, do not do it; if it is not true, do not say it." Source: Meditations 12.17.'],
      conseq: ['n', 'As a Stoic, held that virtue is the only good; outcomes are "indifferent". Source: Meditations.'],
      pleasure: ['n', 'Argued that pleasure is neither good nor useful, since no good person regrets passing one up. Source: Meditations 8.10.'],
      animals: ['y', 'Treat animals, which lack reason, "with generosity and freedom", since you have reason and they don\'t. Source: Meditations 6.23.'],
      meat: ['s', 'Never wrote about eating meat.'],
      alcohol: ['s', 'Never wrote about drinking.'],
      onelaw: ['y', 'If we share reason, we share one law, and are fellow citizens of one world. Source: Meditations 4.4.'],
      forgive: ['y', 'Wrongdoers act from ignorance; "the best revenge is not to be like that." Source: Meditations 2.1, 6.6.'],
      duty: ['y', '"At dawn, when you have trouble getting out of bed, tell yourself: I am rising to do the work of a human being." Source: Meditations 5.1.'],
      simple: ['y', 'Thanked his mother for teaching him a simple life, far from the ways of the rich. Source: Meditations 1.3.'],

      democracy: ['n', 'Hoped for a monarchy that respects its subjects\' freedom, under equal laws. Source: Meditations 1.14.'],
      rebel: ['s', 'Never wrote about whether citizens may defy their ruler.'],
      league: ['s', 'Never wrote on alliances between nations.'],
      markets: ['s', 'Never wrote on trade or markets.'],
      execution: ['s', 'Never wrote on capital punishment, though executions happened under his rule.'],
      women: ['s', 'Never wrote on the rights of women.'],
      church: ['s', 'Never wrote on religion and government; as emperor he was also Rome\'s chief priest.'],
      slavery: ['s', 'Never condemned slavery, which was everywhere in his empire.'],
      colonies: ['s', 'Never wrote on ruling foreign lands, though he mocked the pride of conquerors ("a spider is proud of catching a fly"). Source: Meditations 10.10.'],
      cosmo: ['y', '"My city and country, as Antoninus, is Rome; as a human being, it is the world." Source: Meditations 6.44.'],

      god: ['y', 'Honoured the gods, convinced of their existence by experiencing their power. Source: Meditations 12.28.'],
      proof: ['s', 'Believed in the gods from experience, and never offered a proof from pure reason.'],
      afterlife: ['n', 'At most the soul lasts a while, then is dissolved back into the reason of the universe. Source: Meditations 4.21.'],
      goodnature: ['y', 'People are made to work together, and do wrong only from ignorance of good and evil. Source: Meditations 2.1.'],
      experience: ['s', 'Never wrote on where knowledge comes from.'],
      passions: ['y', 'The "ruling faculty" of reason should never be dragged around by the passions. Source: Meditations 2.2, 7.55.'],
      pray: ['y', 'Pray not "let me not lose my child" but "let me not fear to lose him." Source: Meditations 9.40.'],
      suffering: ['y', '"The impediment to action advances action. What stands in the way becomes the way." Source: Meditations 5.20.'],
      fear: ['n', 'Death is a natural process, like birth, and nothing to fear. Source: Meditations 2.12, 9.3.'],
      stars: ['y', '"Watch the stars in their courses as if you ran alongside them." Source: Meditations 7.47.'],
    },
  },

  /* ---------- No. 3 · Tue Dec 15 2026 (main table: Rousseau, Kautilya, Smith) ---------- */
  {
    mystery: 'gandhi',
    suspects: ['gandhi', 'lincoln', 'washington', 'jefferson', 'mandela', 'king', 'douglass', 'churchill', 'napoleon', 'tolstoy'],
    answers: {
      bce: ['n', 'Born in 1869.'],
      pre1500: ['n', 'Born in 1869.'],
      b1700: ['n', 'Born in 1869.'],
      b1800: ['y', 'Born on 2 October 1869 in Porbandar, India.'],
      into1900: ['y', 'Lived until 1948.'],
      europe: ['n', 'Studied law in London for three years, but lived most of his life in India and South Africa.'],
      asia: ['y', 'Born in India, and led its independence movement.'],
      africa: ['y', 'Lived in South Africa for 21 years, from 1893 to 1914.'],
      americas: ['n', 'Never visited the Americas.'],
      age70: ['y', 'Died at 78.'],
      english: ['n', 'His first language was Gujarati.'],

      ruler: ['n', 'Led India\'s independence movement, but never held office.'],
      soldier: ['n', 'Organised an ambulance corps in the Boer War, but never carried a weapon.'],
      prison: ['y', 'Jailed many times, in South Africa and India, for over six years in total.'],
      teacher: ['n', 'Ran schools at his settlements, but earned his living as a lawyer.'],
      lawyer: ['y', 'Trained as a barrister in London and practised law in Bombay and South Africa.'],
      married: ['y', 'Married Kasturba at 13, in an arranged marriage.'],
      children: ['y', 'Had four sons.'],
      wealth: ['y', 'His father was chief minister of the small princely state of Porbandar.'],
      violent: ['y', 'Shot dead in Delhi in January 1948.'],
      book: ['y', 'An Autobiography: The Story of My Experiments with Truth, and Hind Swaraj.'],

      lie: ['n', 'Truth was his highest principle: "Truth is God." Source: An Autobiography.'],
      conseq: ['n', '"The means may be likened to a seed, the end to a tree." A good end cannot come from bad means. Source: Hind Swaraj (1909).'],
      pleasure: ['n', 'Took vows of self-restraint and saw the pursuit of pleasure as an obstacle to truth. Source: An Autobiography.'],
      animals: ['y', 'Ahimsa, non-harm, extends to every living being. Source: The Moral Basis of Vegetarianism.'],
      meat: ['y', 'A lifelong vegetarian on moral grounds. Source: The Moral Basis of Vegetarianism.'],
      alcohol: ['y', 'Vowed never to drink, and made prohibition part of his programme for India.'],
      onelaw: ['y', 'There is one Truth, which binds all people and all faiths. Source: An Autobiography.'],
      forgive: ['y', '"The weak can never forgive. Forgiveness is the attribute of the strong." Source: Young India (1931).'],
      duty: ['y', 'Fasted almost to death and spent years in jail for his principles.'],
      simple: ['y', 'Gave up his possessions, wore homespun cloth and lived in an ashram.'],

      democracy: ['y', 'Under democracy, "the weakest should have the same opportunity as the strongest." Source: Harijan.'],
      rebel: ['y', 'Taught nonviolent civil disobedience: a duty to break unjust laws and accept the penalty. Source: Hind Swaraj.'],
      league: ['y', 'The 1942 Quit India resolution, passed at the meeting he led, called for a world federation of free nations.'],
      markets: ['n', 'Wanted self-reliant villages and homespun cloth rather than free trade and big industry. Source: Hind Swaraj.'],
      execution: ['n', 'Opposed capital punishment: only God, who gives life, may take it.'],
      women: ['y', 'Woman is man\'s companion, "gifted with equal mental capacities". Source: Speeches and Writings.'],
      church: ['y', 'Wanted faith to guide each person\'s politics, but said: "If I were a dictator, religion and State would be separate." Source: Harijan (1946).'],
      slavery: ['y', 'Fought every form of human subjection, including untouchability in India.'],
      colonies: ['n', 'Spent his life ending British rule over India.'],
      cosmo: ['y', '"For me patriotism is the same as humanity." Source: Young India.'],

      god: ['y', 'Believed in God, whom he called Truth. Source: "God Is", Young India (1928).'],
      proof: ['n', 'Reason can show God\'s existence only "to a limited extent"; faith goes beyond reason. Source: "God Is", Young India (1928).'],
      afterlife: ['y', 'Believed in the soul\'s rebirth, as Hindus do.'],
      goodnature: ['y', 'Believed that even an oppressor\'s heart can be won over by love and suffering.'],
      experience: ['s', 'Never wrote on where knowledge comes from.'],
      passions: ['y', 'Practised strict self-restraint (brahmacharya) for decades. Source: An Autobiography.'],
      pray: ['y', 'Held prayer meetings every day; prayer was "the key of the morning and the bolt of the evening."'],
      suffering: ['y', 'Taught that freely accepted suffering can melt an opponent\'s heart.'],
      fear: ['n', 'Faced death calmly, and refused armed guards even after attempts on his life.'],
      stars: ['s', 'Never wrote about the night sky.'],
    },
  },
];
