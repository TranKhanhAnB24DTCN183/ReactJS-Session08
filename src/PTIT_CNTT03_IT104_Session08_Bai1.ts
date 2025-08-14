enum WeekDays {
  Monday = 'Thứ Hai',
  Tuesday = 'Thứ Ba',
  Wednesday = 'Thứ Tư',
  Thursday = 'Thứ Năm',
  Friday = 'Thứ Sáu',
  Saturday = 'Thứ Bảy',
  Sunday = 'Chủ Nhật'
}

class EnumHelper<T> {
  public enumObj: T;
  constructor(enumObj: T) {
    this.enumObj = enumObj;
  }

  public getValues(): string[] {
    return Object.keys(this.enumObj as any).map(key => (this.enumObj as any)[key]);
  }

  public printAll(): void {
    this.getValues().forEach(value => console.log(value));
  }
}

const weekDaysHelper = new EnumHelper(WeekDays);

console.log('Các ngày trong tuần:');
weekDaysHelper.printAll();
