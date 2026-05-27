let numOne = 3
let numTwo = 3

console.log(numOne == numTwo)      // true

let js = 'JavaScript'
let py = 'Python'

console.log(js == py)             //false 

let lightOn = true
let lightOff = false

console.log(lightOn == lightOff) // false

let nums = [1, "ceren", 3]

console.log(nums)

nums[1] = 2

console.log(nums)

let number = [1, 2, 3]
let numbers = [1, 2, 3]

console.log(number == numbers)  // false

let numara1 = [1, 2, 3]
// let numara2 = [1, 2, 3]

let numara2 = numara1

console.log(numara1 == numara2)  // true

let userOne = {
name:'Ceren',
role:'Efe',
country:'Turkey'
}

let userTwo = {
name:'Ceren',
role:'Efe',
country:'Turkey'
}

console.log(userOne == userTwo) // false

let userOnee = {
name:'Leyla',
role:'Kaya',
country:'Finland'
}

let userTwoo = userOnee

console.log(userOnee == userTwoo)  // true

let age = 35
const gravity = 9.81  // we use const for non-changing values, gravitational constant in  m/s2
let mass = 72         // mass in Kilogram
const PI = 3.14       // pi a geometrical constant

// More Examples
const boilingPoint = 100 // temperature in oC, boiling point of water which is a constant
const bodyTemp = 37      // oC average human body temperature, which is a constant

console.log(age, gravity, mass, PI, boilingPoint, bodyTemp)

