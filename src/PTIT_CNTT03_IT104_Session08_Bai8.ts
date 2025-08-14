function partialUpdate<T>(obj: T, updates: Partial<T>): T {
  return { ...obj, ...updates };
}

const person = { name: 'Tran Khanh An', age: 20, job: 'IT' };

console.log(partialUpdate(person, { age: 21 }));
console.log(partialUpdate(person, { name: 'Tran Huu Khang', job: 'Designer' }));
