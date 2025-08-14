var WeekDays;
(function (WeekDays) {
    WeekDays["Monday"] = "Th\u1EE9 Hai";
    WeekDays["Tuesday"] = "Th\u1EE9 Ba";
    WeekDays["Wednesday"] = "Th\u1EE9 T\u01B0";
    WeekDays["Thursday"] = "Th\u1EE9 N\u0103m";
    WeekDays["Friday"] = "Th\u1EE9 S\u00E1u";
    WeekDays["Saturday"] = "Th\u1EE9 B\u1EA3y";
    WeekDays["Sunday"] = "Ch\u1EE7 Nh\u1EADt";
})(WeekDays || (WeekDays = {}));
class EnumHelper {
    constructor(enumObj) {
        this.enumObj = enumObj;
    }
    getValues() {
        return Object.keys(this.enumObj).map(key => this.enumObj[key]);
    }
    printAll() {
        this.getValues().forEach(value => console.log(value));
    }
}
const weekDaysHelper = new EnumHelper(WeekDays);
console.log('Các ngày trong tuần:');
weekDaysHelper.printAll();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session08_Bai1.js.map