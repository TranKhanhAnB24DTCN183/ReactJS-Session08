function printMessage<T extends boolean>(flag: T): void {
  if (flag) {
    console.log('Xin chào');
  } else {
    console.log('Tạm biệt');
  }
}

const check: boolean = true;
printMessage(check);

const check2: boolean = false;
printMessage(check2);
