//object constructor
const tinderUser = new Object()

tinderUser.id = "123ab"
tinderUser.name = "sammy"
tinderUser.isLoggedIn=false
// console.log(tinderUser)

//objects insode objects
const regularUser = {
    email: "apurv@gmail.com",
    fullname: {
        userfullname: {
            firstname: "apurv",
            lastname:"kumar"
        }
    }
}
//console.log(regularUser.fullname)

//mergeing objects
const obj1 = { 1: "a", 2: "b", 3: "c" }
const obj2 = { 4: "d", 5: "e" }
//const obj3 = { obj1, obj2 }
const obj3 = Object.assign({},obj1,obj2)
console.log(obj3)

const obj4 = { ...obj1, ...obj2 }
console.log(obj4)

//whaen data come from database
const user = [
    {
        id: 1
    },
    {
        id:2
    },
    {
        id:3
    },
]
user[1].id //used to  fetch data from array

//this method help in convering array
console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))

// addditional information about object that will help in MERN
//Basically this  whole concept is all about destructuring
const course = {
    courseName: "js",
    pprice: "999",
    courseInstructor:"Apurv"
}
const { courseName, courseInstructor } = course
console.log(courseName, courseInstructor)