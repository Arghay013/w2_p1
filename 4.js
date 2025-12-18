let year = parseInt(prompt());

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    alert("Leap Year");
} else {
    alert("Not Leap Year");
}