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

// STRINGS

let space = ' '           // an empty space string
let firstName = 'Ceren'
let lastName = 'Efe'
let country = 'Turkey'
let city = 'Istanbul'
let language = 'JavaScript'
let job = 'teacher'
let ageee = 250

let fullName = firstName + space + lastName + ' ' + ageee; // concatenation, merging two string together.
console.log(fullName);

const paragraph = "My name is Asabeneh Yetayeh. I live in Finland, Helsinki.\
I am a teacher and I love teaching. I teach HTML, CSS, JavaScript, React, Redux, \
Node.js, Python, Data Analysis and D3.js for anyone who is interested to learn. \
In the end of 2019, I was thinking to expand my teaching and to reach \
to global audience and I started a Python challenge from November 20 - December 19.\
It was one of the most rewarding and inspiring experience.\
Now, we are in 2020. I am enjoying preparing the 30DaysOfJavaScript challenge and \
I hope you are enjoying too."

console.log(paragraph)

console.log('I hope everyone is enjoying the 30 Days Of JavaScript challenge.\nDo you ?') // line break


const paragraph2 = "My name is Asabeneh Yetayeh. I live in Finland, Helsinki. \nI am a teacher and I love teaching. I teach HTML, CSS, JavaScript, React, Redux, \nNode.js, Python, Data Analysis and D3.js for anyone who is interested to learn. \nIn the end of 2019, I was thinking to expand my teaching and to reach \nto global audience and I started a Python challenge from November 20 - December 19.\nIt was one of the most rewarding and inspiring experience.\nNow, we are in 2020. I am enjoying preparing the 30DaysOfJavaScript challenge and \nI hope you are enjoying too."

console.log(paragraph2)

const paragraph3 = `My name is Asabeneh Yetayeh. I live in Finland, Helsinki.
I am a teacher and I love teaching. I teach HTML, CSS, JavaScript, React, Redux,
Node.js, Python, Data Analysis and D3.js for anyone who is interested to learn.
In the end of 2019, I was thinking to expand my teaching and to reach
to global audience and I started a Python challenge from November 20 - December 19.
It was one of the most rewarding and inspiring experience.
Now, we are in 2020. I am enjoying preparing the 30DaysOfJavaScript challenge and
I hope you are enjoying too.`;

console.log(paragraph3);

console.log(`The sum of 2 and 3 is 5`)              // statically writing the data
let a = 2
let b = 3
console.log(`The sum of ${a} and ${b} is ${a + b}`) // injecting the data dynamically

