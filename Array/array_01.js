// JS is a single threaded and everything works in a process
const myArr = [0, 1, 2, 3, 4];

// //shallow copy: store at same references
// //Deep  copy:  copy of an object whose properties do not share the same reference as those of source objectfrom which copy was made

// console.log(myArr[0])
// console.log(myArr.length)
// myArr.push(6)
// console.log(myArr)
// myArr.push(5)
// console.log(myArr)
// console.log(myArr.length);
// console.log(myArr.includes(9))
// console.log(myArr.indexOf(4))

// const newArr = myArr.join() //cpnvert myArr into string
// console.log(myArr)
// console.log(typeof newArr)

//slice, splice
console.log("A", myArr);

//slice: do not manipulate array
const myn1 = myArr.slice(1, 3);
console.log(myn1);

console.log("B",myArr)
//splice: includes last elemnt but manipulate array also
const myn2 = myArr.splice(1, 3);
console.log("C",myArr)
console.log(myn2);