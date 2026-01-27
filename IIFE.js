// Immediately Invoked function expression

// AN EXAMPLE OF NAMEDD IIFE
(function chai() {
    console.log(`DB Connected`);
})();

//  is IIFE  function jo jb bhi  likho to usko end krne ke liye semicolon ka use krna ha

// AN EXAMPLE OF SIMPLE IIFE
(() => {
    console.log(`db CONNECTED TO`)
})();

//AN EXAMPLE OF PARAMETER IIFE
((name)=> {
    console.log(`Hello ${name}`)
})('Apurv')

// global scope ke pollution se problem hoti ha bhut baar ti uss global scope ke jis variable ya function se problem hoti ha uske pollution ko hatane ke liye IIFE ka use krte ha 
// (): first paranthesis is used to write function definition and second parenthesis is used for execution call
//IIFE mtlb jo function immediately execute ho jaaye