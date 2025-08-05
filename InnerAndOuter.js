

// InnerFunction and OutterFunction

function world(){
    var name = "MD Mahabub";
  // outer function
    function Inner(){
        //Inner function
        console.log(name);

    }Inner()
}world()