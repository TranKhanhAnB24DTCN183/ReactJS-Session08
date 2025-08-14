function reverseArray(arr) {
    const reversed = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}
const numbers = [1, 2, 3, 4, 5];
console.log('Mảng số ban đầu:', numbers);
console.log('Mảng số sau khi đảo:', reverseArray(numbers));
const strings = ['Hello', 'World', 'TypeScript'];
console.log('\nMảng chuỗi ban đầu:', strings);
console.log('Mảng chuỗi sau khi đảo:', reverseArray(strings));
const booleans = [true, false, true, true];
console.log('\nMảng boolean ban đầu:', booleans);
console.log('Mảng boolean sau khi đảo:', reverseArray(booleans));
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session08_Bai3.js.map