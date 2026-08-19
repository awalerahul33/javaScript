const score = 100;
console.log(`The score is ${score}`);


const balance = new Number(100);
console.log(balance);

//console.log(`The type of score is ${typeof score} and ${typeof balace}`);
console.log(balance.toString().length);
console.log(balance.toFixed(2));

const num1 = 100.6753;
console.log(num1.toPrecision(4));

const num2 = 100000000;
console.log(num2.toExponential(2));
console.log(num2.toLocaleString('en-US', { style: 'currency', currency: 'INR' }));

//******************* Maths*******************************
console.log(Math.PI);
console.log(Math.E);
console.log(Math.abs(-5));// negative to positive
console.log(Math.round(4.6)); //round to nearest integer
console.log(Math.ceil(4.2)); // round up to nearest integer
console.log(Math.floor(4.8)); // round down to nearest integer
console.log(Math.min(4, 5, 6)); //log the minimum value
console.log(Math.max(4, 5, 6));//log the maximum value
console.log(Math.random()); //log a random number between 0 and 1
console.log(Math.floor(Math.random() * 10) + 1); //log a random number between 1 and 10
console.log(Math.sqrt(25)); //log the square root of 25


const a=10;
const b=20;
console.log(Math.floor(Math.random() * (b - a + 1)) + a); // random number between a and b
