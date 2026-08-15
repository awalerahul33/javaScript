const accountId = 1234567890
let accountEmail =  "Rahul@google.com"
var accountPassword = "12345"
accountCity = "Mumbai"
let accountState;

accountEmail ="rara@google.com" //we most probably use let and const only
accountPassword ="23232323" //var is not fine for block scope { ...}
accountCity = "Pune" //this is not the correct way to assign variable

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

/*prefer not to use Var
because of issue in block scope and functional scope
*/

