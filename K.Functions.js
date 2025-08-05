function greet(name){
    return "Hello, " + name;
}

greet("Mahabub");
console.log(greet("Mahabub"));


function add(a, b){
    return a+b;
}

let x = add(20, 30);
console.log(x);


function subtract(a,b){
    return a -b;
}

console.log(subtract(100,300));

// multiply

function multiply(x,y){
    return x * y;
}

console.log(multiply(20,10));

// divide

function divide(x,y,z){
    return (x*y)/z;
}

const div = divide(10,20,30);
console.log(div);
console.log(Math.round(div));
console.log(Math.floor(div));
console.log(Math.ceil(div));

// isEven number

function isEven(a){
    return a % 2 === 0;
}

console.log(isEven(10));


function getFullName(firstName, lastName) {
  return firstName + " " + lastName;
}
getFullName("Md", "Mahabub");
  