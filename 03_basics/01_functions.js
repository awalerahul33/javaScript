function myName() {
    console.log('R');
    console.log('a');
    console.log('h');
    console.log('u');
    console.log('l');
}

//myName();

//**********************function definitions*******************/
function addTwoNumbers(a, b) {
    return a + b;
}

//const sum = addTwoNumbers(5, 10); // returns 15
//const sum = addTwoNumbers(5, 'a'); // returns 5a
//const sum = addTwoNumbers(5, true); // returns 6 (true is converted to 1)
//const sum = addTwoNumbers(5, undefined); // returns NaN (undefined is converted to NaN)
//const sum = addTwoNumbers(5, null); // returns 5 (null is converted to 0)
//console.log(sum);


//**********************function expressions*******************/
const userLoginMessage = function(username) {
    return `Welcome ${username}`;
};

//console.log(userLoginMessage("Rahul"));

//**********************function with if else *******************/

const userLoginMessage1 = function(username = 'rahul') {
    if (!username) {
        return "Please enter a valid username";
    } else {
        return `Welcome ${username}`;
    }
};

console.log(userLoginMessage1("RAHUL"));