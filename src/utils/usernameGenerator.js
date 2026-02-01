const ADJECTIVES = [
  'Happy', 'Bright', 'Cool', 'Swift', 'Bold', 'Calm', 'Eager', 'Fair',
  'Gentle', 'Jolly', 'Kind', 'Lively', 'Merry', 'Nice', 'Proud', 'Silly',
  'Witty', 'Joyful', 'Brave', 'Smart', 'Wise', 'Fine', 'Wild', 'Young',
];

const NOUNS = [
  'Panda', 'Tiger', 'Eagle', 'Lion', 'Wolf', 'Fox', 'Bear', 'Hawk',
  'Owl', 'Cat', 'Dog', 'Deer', 'Rabbit', 'Koala', 'Whale', 'Dolphin',
  'Phoenix', 'Dragon', 'Falcon', 'Eagle', 'Raven', 'Swan', 'Star', 'Moon',
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

export function generateUsername() {
  const adjective = getRandomElement(ADJECTIVES);
  const noun = getRandomElement(NOUNS);
  const number = generateRandomNumber(1000);
  
  return `${adjective}${noun}${number}`;
}

