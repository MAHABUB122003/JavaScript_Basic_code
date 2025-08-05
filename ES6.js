
function name(...x){
    console.log(x)
}

name("tome", "hasan", 'emon')
//Restperamiter

function fun(...name){
    return name;
}

console.log(fun("Mahabub", "hasan", "emon"));

function Student(...name){
    console.log(name);
}
Student("Rasel", "Shuhag", "Ashik", "Faysal", "Mahabub")