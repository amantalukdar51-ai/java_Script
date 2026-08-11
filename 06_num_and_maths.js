const score = 40
console.log(score)
const balance = new Number(100)
console.log(balance)
console.log(balance.toString().length)
console.log(balance.toFixed(2))
const num = 24.5675
console.log(num.toPrecision(4))
//--------Maths---------//
console.log(Math.abs(-10));
console.log(Math.round(4.63))
console.log(Math.min(4,3,6,2,3,1,))
console.log(Math.random()) //----Important
console.log((Math.random()*10)+1) 
console.log(Math.floor(Math.random()*10)+1) 
//below is very important//
const min = 10
const max = 20
console.log(Math.floor(Math.random()*(max-min+1))+min)