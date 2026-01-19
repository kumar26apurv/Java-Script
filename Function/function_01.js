// //Basic explanation
// function sayMyName() {
//     console.log("A");
//     console.log("P");
//     console.log("U");
//     console.log("R");
//     console.log("V");
// }
// sayMyName()

// function addTwoNumbers(num1, num2) {
//     console.log(num1+num2)
// }
// const result=addTwoNumbers(3, 4)
// console.log("Result: ", result) //return undefined

//reason and fix is explained here:
function addTwoNumbers(num1, num2) {

    // //method 1
    // let result = num1 + num2
    // return result

    //method 2
    return num1+num2
}
const result = addTwoNumbers(3, 4)
console.log("Result: ",result)
