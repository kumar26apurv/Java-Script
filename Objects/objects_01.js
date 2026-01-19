//two method to declare objects that are literal and constructor
//singleton: created when we create object using constructor


const mySym=Symbol("Key1")

//Object literals: not fomr singelton
const JsUser = {
    name: "Apurv",
    "full name": "Apurv Kumar",
    // mySym:"myKey1", //does not form symbol
    [mySym]:"mykey1", //use square bracket to use like symbol
    age: 18,
    location: "Bhilai",
    email: "apurv@gmail.com",
    isLoggedIn: false,
    lastLoginDays:["Monday", "Thursday"]
}

//how to access literals
console.log(JsUser.email) //not suggested in practice
console.log(JsUser["email"])
console.log(JsUser["full name"])
console.log(JsUser[mySym])

JsUser.email = "apurv@jfvjd.com"
//Object.freeze(JsUser) //stop changing the object
console.log(JsUser)

//OBJECT USING FUNCTIONS
JsUser.greeting = function () {
    console.log(`Hello JS User, ${this.name}`)
}

console.log(JsUser.greeting)//throw undefined
console.log(JsUser.greeting())
