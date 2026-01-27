const user = {
    username: "Apurv",
    price: 999,
    
    welcomemMessage: function () {
        console.log(`${this .username}, welcome to website`)
    }
}
user.welcomemMessage()

//in arrow function there is no need to give arrow name
//Arrow function
const chai = () => {
    let username = "Apurv"
    console.log(this.username)
}
chai()

//basic arrow function example: Explicit return
const sum = (num1, num2) => {
    return num1+num2
}
console.log(sum(52, 66))

// implicit return: uses of small braces in arrow function
const sum2 = (num1, num2) => num1 + num2;
console.log(sum2(32, 23));

//importantpoint:
// if we wrap arrowfunction with curly {} braces then we have to write return otherwiseif we write it directly or use small () bracekts instead of it then there is no need to write return
// so using curly braces method is known as explicit return and small braces method as implicit return
