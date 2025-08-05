
// There are three type of Scopr such as 
// 1. Block Scope
// 2. Function Scope
// 3. Global Scope

var name = "Mahabub";

function fun(){
    console.log(name);
}
fun()

// function Scope 

function fun1(){
    var name = "Function Scope";
    console.log(name);
}
fun1()

console.log(name) // global scope

// block Scope

{
    let block = "Block Scope";
    console.log(block);
}

// console.log(block) shows error massege.