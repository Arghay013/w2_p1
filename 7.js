let numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
let arr = [];
for (let i = 0; i < numbers.length; i++) {
    let flag = false;
    for (let j = 0; j < arr.length; j++) {
        if (numbers[i] === arr[j]) {
            flag = true;
            break;
        }
    }
    if (!flag) {
        arr.push(numbers[i]);
    }
}

console.log(arr);
