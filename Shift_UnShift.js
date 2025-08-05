
//shift and Unshift 

var frnd = ["Mahabub", 'Hasan', 'Emon', 'Rasel', 'faysal', 'Rayhan'];

console.log(frnd)
frnd.shift();
console.log(frnd)
frnd.unshift("Mahabub")
console.log(frnd)


console.log(frnd.slice(2,4))
console.log(frnd.slice(4,5))
console.log(frnd.slice(1,5))

//splice

console.log(frnd)
frnd.splice(2,3,"Brother");
console.log(frnd)