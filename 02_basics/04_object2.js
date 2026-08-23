// ******************** Singleton object ********************/
const singletonObject = {
  name: "Singleton",
  age: 30
};  

//console.log(singletonObject);

//*******************non-singleton object*******************/
const singletonObject2 = {}
//console.log(singletonObject2);

singletonObject2.name = "Rahul";
singletonObject2.age = 30; 
//console.log(singletonObject2);

//*******************nested objects*******************/
const nestedObject = {
  name: "Nested",
  details: {
    age: 30,
    address: {
      street: "123 Main St",
      city: "New York",
      state: "NY"
    }
  }
};
//console.log(nestedObject.details.address.city); // New York 

//*******************object combination*******************/
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const combinedObject = Object.assign({}, obj1, obj2, nestedObject);
//console.log(combinedObject); // { a: 1, b: 2, c: 3, d: 4, name: 'Nested', details: { age: 30, address: { street: '123 Main St', city: 'New York', state: 'NY' } } }

/*const combinedObject = {
  ...obj1,
  ...obj2,
  ...nestedObject
};*/
//console.log(combinedObject); // { a: 1, b: 2, c: 3, d: 4, name: 'Nested', details: { age: 30, address: { street: '123 Main St', city: 'New York', state: 'NY' } } }

//********************object methods*******************/
// console.log(Object.keys(nestedObject)); // ['a', 'b', 'c', 'd', 'name', 'details']
// console.log(Object.values(nestedObject)); // [1, 2, 3, 4, 'Nested', { age: 30, address: { street: '123 Main St', city: 'New York', state: 'NY' } }]   
// console.log(Object.entries(nestedObject)); // [['a', 1], ['b', 2], ['c', 3], ['d', 4], ['name', 'Nested'], ['details', { age: 30, address: { street: '123 Main St', city: 'New York', state: 'NY' } }]]

//********************Object hasOwnProperty*******************/
// console.log(nestedObject.hasOwnProperty('name')); // true
// console.log(nestedObject.hasOwnProperty('age')); // false


//*************************object destructuring*******************/
const { name :n1, details } = nestedObject; //destructuring assignment
//console.log(n1, details);
