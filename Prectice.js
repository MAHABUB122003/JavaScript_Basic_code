const name = "Mahabub"
const age = 23;

console.log("My name is ", name, "I am ", age);
console.log(`This is ${name} & I am ${age}`)
console.log(`My name is ${name}. I am ${age} years old.`)

// Object Distruction


const array = [1,2,3,4,5,6,7]

let [a,b,c,...z] = array;

console.log(a,b,c,z)

const arr = [1,2,3,4,6,7,2,3,6];
let [f,g,...h] = arr;
console.log(f,g,h)



