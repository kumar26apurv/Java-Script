//another way of declaring number
const balance = new Number(100.225)
console.log(balance);

console.log(balance.toString().length)
console.log(balance.toFixed(2))

const num=100.295
console.log(num.toPrecision(4))


// +++++++++++++ MATHS ++++++++++++++++++++++

console.log(Math);
console.log(Math.abs(-4))//negative to positive only
console.log(Math.round(4.7))//output 5
console.log(Math.ceil(5.2))//output 6 as it move above
console.log(Math.floor(5.7))//output 5 as it move below only

console.log(Math.random())
console.log((Math.random() * 10) + 1)
console.log(Math.floor(Math.random()*10)+1)