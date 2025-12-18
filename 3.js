let arr = [5, 12, 1, 19, 3, 7, 15, 2, 20, 9, 4, 6, 18, 10, 14, 8, 11, 16, 13, 17];
// arr.sort();
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
}
console.log(arr);