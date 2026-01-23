// var c = 300 //global scope
// let a = 300
// //local scope
// if (true) {
//     let a = 10; //outside it, it wil not work
//     const b = 20; // same as let but you cann't change value
//     var c = 23; //outside loop, statement, it can be accessed
// }

// //console.log(a);
// //console.log(b);
// console.log(c);

// curly braces {} are scope

//nested scope
function one() {
    const username="Apurv"
    function two() {
        const website = "youtube"
        console.log(username)
    }
    // console.log(website)
    two()
}
one()

//two method of declaring function

//method 1:
addOne(5)
function addOne(num) {
    return num + 1;
}

//method 2:
const addTwo = function (num) {
    return num+2
}
addTwo(5) // ifyou use it before declaration it  will throw error in this case but in method 1 you can use it

// it happens because in method q we use it as a function only but in method 2 we use it as expression which is later being used in hoisting