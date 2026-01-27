// for of loops
const arr=[1,2,3,4,5]
for (const num of arr) {
    //console.log(num);
}

const greetings = "Hello World"
for (const greet of greetings) {
    if (greet === " ") {
        break;
    }
    //console.log(`Each character is ${greet}`)
}

// MAPS
//map  do not store duplicate value or repeat duplicates
const map = new Map()

map.set('IN', 'India')
map.set('UK', 'United Kingdom')
map.set('FR', 'France')

//method 1 without destructuring
for (const key of map) {
    console.log(key)   
}

//method 2 with destructuring
for (const [key, value] of map) {
    console.log(key, ':', value)//what ever you want to  print just write either key or its value
}
//map is not iterable and can not use forin loop in map

// if we  use for in loop in array it will return the index of the element array like 0, 1 ... not the value if we print key directly or if i want the vakue then we have to write arrayName[key] then the value will be printed
