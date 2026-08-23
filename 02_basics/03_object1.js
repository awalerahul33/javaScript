const mySymbol = Symbol("mySymbol");

const userInfo = {
  name: "Rahul",
  "address": "123 Main St",
  age: 30,
  email: "rahul@example.com",
  location: {
    city: "New York",
    state: "NY",
    zip: "10001"
  },
  [mySymbol]: "Password123"
}

// console.log(userInfo.name); // Rahul
// console.log(userInfo.address); // 123 Main St
// console.log(userInfo.age); // 30
// console.log(userInfo.email); //  rahul@example.com
// console.log(userInfo.location.city); // New York
// console.log(userInfo.location.state); // NY
// console.log(userInfo.location.zip); // 10001
// console.log(userInfo.mySymbol); // Password123 considering as a string.
// console.log(userInfo[mySymbol]); // Password123 considering as a symbol.

userInfo.greetings = function() {
  console.log("This is a function inside an object.");
}

userInfo.greetings1 = function() {
  console.log(`This is a function inside an object. and my name is ${this.name} and I live in ${this.location.city}, ${this.location.state}.`);
}

console.log(userInfo.greetings()); // This is a function inside an object.
console.log(userInfo.greetings1()); // This is a function inside an object. and my name is Rahul and I live in New York, NY.




