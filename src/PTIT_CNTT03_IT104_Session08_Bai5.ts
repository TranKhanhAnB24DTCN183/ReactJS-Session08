function findFirstEven<T extends number>(arr: T[]): T | undefined {
  return arr.find(num => num % 2 === 0);
}

const numbers = [1, 3, 4, 7, 8, 9];
console.log('Mảng có số chẵn:', numbers);
console.log('Số chẵn đầu tiên:', findFirstEven(numbers));
