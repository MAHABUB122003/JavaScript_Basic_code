var num1= 20;
var num2 = 30;

console.log(num1 + num2); // normal code

// convert string to number type by using parseFloat or parseInt!

var num1 = "30";
var num2 = 50;

num1 = parseFloat(num1);
console.log(num1+ num2);

num2 = parseInt(num2);
var result = num1 + num2;
console.log(result);

num2 = ""+ num2;
console.log(num1+num2);
console.log(typeof num2)