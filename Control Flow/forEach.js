const coding = ['js', 'cpp', 'java', 'go', 'react']

//simce this function in running inside an array so there is no need to give this array any kind of name

//basic method
coding.forEach(function (item) {
    console.log(item)
})

//using arrwofunction
coding.forEach((item) => {
    console.log(item)
})

//to get item with their index

coding.forEach((item, index, arr) => {
    console.log(item, index, arr)
})

// object inside array
const myCoding = [
    {
        languageName: 'Java',
        languageFile:'Java'
    },
    {
        languageName: 'JavaScript',
        languageFile:'js'
    },
    {
        languageName:'C++',
        languageFile:'cpp'
    },
]
myCoding.forEach((item) => {
    console.log(item.languageName)
})