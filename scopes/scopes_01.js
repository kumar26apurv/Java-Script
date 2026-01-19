var c = 300 //global scope
let a = 300
//local scope
if (true) {
    let a = 10; //outside it, it wil not work
    const b = 20; // same as let but you cann't change value
    var c = 23; //outside loop, statement, it can be accessed
}

//console.log(a);
//console.log(b);
console.log(c);

// curly braces {} are scope