function findElement(arr, value) {
    for (const element of arr) {
        if (element === value) {
            return element;
        }
    }
    return undefined;
}
// Ví dụ sử dụng
const numbers = [1, 2, 3, 4, 5];
console.log('Mảng số:', numbers);
const result1 = findElement(numbers, 3);
console.log(result1);
const strings = ['apple', 'banana', 'cherry'];
console.log('Mảng chuỗi:', strings);
const result2 = findElement(strings, 'banana');
console.log(result2);
const result3 = findElement(strings, 'orange');
console.log(result3);
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session08_Bai6.js.map