// //can we use it on object or not
// //answer is here the  object os not iterable, iterating the object uses different method
// const myObject = {
//     'game1': 'NFS',
//     'game2': 'Spiderman'
// }
// for (const [key, value] of myObject) {
//     console.log(key);
// }

// to iterate in object we uses for in loop not for of
const myObject = {
    js: 'Java Script',
    cpp: 'C++',
    rb: 'Ruby',
    go:'Golang'
}
// this method is used to get only key not value
for (const key in myObject) {
    console.log(key)
}
//nethod to get value
for (const key in myObject) {
    console.log(myObject[key])
}
//method to print both together
for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`)
}
