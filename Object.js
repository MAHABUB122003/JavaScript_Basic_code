
const myInfo = {
    name: "MD Mahabubur Rahmna",
    id : 223071107,
    Dept: "CSE",
    Prof: "Student"
}

console.log(myInfo);
console.log(myInfo.name)
console.log(myInfo.id)


function Myinfo(name, Id, Dept, prof){
    this.name = name;
    this.Student_Id = Id;
    this.Dept=Dept;
    this.prof  = prof; 

}

var newObj = new Myinfo("Mahabub", 223, "CSE1", "Student");
console.log(newObj)

function Brother(name, age, prof){
    this.Name = name;
    this.Age = age;
    this.prof = prof;
}

const bro = new Brother("Rasel", 25, "Gental man");
console.log(bro)