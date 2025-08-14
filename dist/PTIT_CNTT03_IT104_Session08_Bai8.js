function partialUpdate(obj, updates) {
    return Object.assign(Object.assign({}, obj), updates);
}
const person = { name: 'Tran Khanh An', age: 20, job: 'IT' };
console.log(partialUpdate(person, { age: 21 }));
console.log(partialUpdate(person, { name: 'Tran Huu Khang', job: 'Designer' }));
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session08_Bai8.js.map