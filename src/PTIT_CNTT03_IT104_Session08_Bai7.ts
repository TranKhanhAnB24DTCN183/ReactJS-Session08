function flatten<T>(arr: T[][]): T[] {
  const flattened: T[] = [];
  for (const subArray of arr) {
    for (const item of subArray) {
      flattened.push(item);
    }
  }
  return flattened;
}

const numbers = [
  [1, 2],
  [4, 5],
  [6, 7]
];
console.log('Mảng hai chiều:', numbers);
const flattenedNumbers = flatten(numbers);
console.log('Mảng phẳng:', flattenedNumbers);

const strings = [
  ['apple', 'banana'],
  ['cherry', 'Tran Khanh An'],
  ['date', 'elderberry']
];
console.log('Mảng hai chiều:', strings);
const flattenedStrings = flatten(strings);
console.log('Mảng phẳng:', flattenedStrings);
