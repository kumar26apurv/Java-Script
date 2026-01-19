const { all } = require("axios")

const marvel_heros = ["thor", "Ironman", "Spiderman"]
const dc_heros = ["superman", "flash", "batman"]

//put array inside array
marvel_heros.push(dc_heros)
console.log(marvel_heros[3])
console.log(marvel_heros[3][1])

const all_heros=marvel_heros.concat(dc_heros)
console.log(all_heros)

// here we uses SPREAD as it make joining of array easy
const all_new_heros = [...marvel_heros, ...dc_heros]
console.log(all_new_heros)

const another_array = [1, 2, 3, [4, 5, 6], 7, [8, [9, 10]]]
const real_another_array = another_array.flat(Infinity)
console.log(real_another_array)

console.log(Array.isArray("Apurv"))
console.log(Array.from("Apurv"))
console.log(Array.from({name:"Apurv"})) //interesting