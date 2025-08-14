function mergeObjects(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
const person = { name: 'Tran Khanh An', age: 20 };
const job = { title: 'IT', salary: 2006 };
const merged = mergeObjects(person, job);
console.log(merged);
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session08_Bai4.js.map