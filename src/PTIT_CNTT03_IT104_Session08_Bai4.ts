function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const person = { name: 'Tran Khanh An', age: 20 };
const job = { title: 'IT', salary: 2006 };

const merged = mergeObjects(person, job);

console.log(merged);
