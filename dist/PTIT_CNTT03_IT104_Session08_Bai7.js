function flatten(arr) {
    const flattened = [];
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
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session08_Bai7.js.map