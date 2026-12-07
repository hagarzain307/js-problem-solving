// problem 1

// var name = window.prompt ('Enter Your Name :');
// var age = window.prompt('Enter Your Age :');

// console.log(` Hello ${name} ! You are ${age} years old and you were born around ${ 2026 - age}` );


///////////////////////////////////////////////////

// problem 2

// var amount =window.prompt(' Enter the amount in EGP :')

// var USD = amount / 47.22 ;
// var EUR = amount / 54.35 ;
// var GBP = amount / 61.95 ;

// console.log( amount, 'EGP = ' +'$ '+ USD +' USD ,' +'€ '+ EUR +' EUR ,'+'£ '+ GBP +' GBP');


///////////////////////////////////////////////////

// problem3

// var num = window.prompt('Enter the number :')

// if( num % 2 == 0){
//     console.log(num + " is even number");

// }
// else{
//     console.log(num + " is odd number");
// }


/////////////////////////////////////////


// problem 4 

// var hour = 23 ;
// if( hour >= 0 && hour <= 11){
//     console.log("Good morning");

// } else if( hour >= 12 && hour <= 17 ){
//     console.log("Good Afternoon ")

// } else if ( hour >= 18 && hour <= 23){
//     console.log(" Good evening ")
// } else {
//     console.log("declare an hour ")
// }


////////////////////////////////////////

// problem 5

// var score1 = Number(prompt("Enter the first number:"))
// var score2 = Number(prompt("Enter the second number:"))
// var score3 = Number(prompt("Enter the third number:"))

// var average = (score1 + score2 + score3) / 3 ;

// if (average >= 50 ){
//     console.log('Average :' + average + " Status : pass")
// }
// else{
//     console.log('Average :' + average + "  , Status : fail")
// }


////////////////////////////////////////////

// problem 6

// var num1 = Number(prompt("Enter the first number:")) 
// var num2 = Number(prompt("Enter the second number:")) 

// var operator = window.prompt( "Enter an operator (+, -, *, /):")

// switch(operator){
//     case "+":
//         console.log(num1, '+' , num2, '=', num1 + num2)

//         break;
//     case "-":
//         console.log(num1, '-' , num2, '=', num1 - num2)

//         break;
//     case "*":
//         console.log(num1, '*' , num2, '=', num1 * num2)

//         break;
//     case "/":
//         console.log(num1, '/' , num2, '=', num1 / num2)

//         break;

//     default :
//     console.log('invalid operator')
// }

/////////////////////////////////////

// problem 7

// var num = Number(prompt("Enter the number:")) 

// for ( var i =1 ; i <= 10 ; i++ ){
//     console.log( `${num} * ${i} = ${num*i} `);
// }

/////////////////////////////////////////////////

// problem 8

// for ( var i =0 ; i<=10 ; i++){
//     if( i % 2 == 0){
//         console.log(i);
//     }
// }

// // another solution 

// for ( var i =2 ; i<=10 ; i+=2){
//     console.log(i);
// }


//////////////////////////////////////////////

// problem 9

// var num = 5;

// var result=1

// for ( i=1 ; i<=num ; i++){
//     result *=i
// }
// console.log(result)


////////////////////////////

// problem 10 

// var num = 1; 

// while( num * num <= 50 ){

//     num ++;
// }

// console.log(num);


/////////////////////////////////

// problem 11

// var num1 = Number(prompt("Enter the first number:"));
// var num2 = Number(prompt("Enter the second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After swapping:");
// console.log("num1 =", num1);
// console.log("num2 =", num2);


////////////////////////////

// problem 12

// var age = window.prompt("Enter your age")
// var hasTicket = window.prompt("Has a Ticket ? ")

// if ( age >= 18 || hasTicket == true){
//     console.log("Access granted: true")

// } else{
//     console.log("Access granted: false")
// }

///////////////////////////

// problem 13 

// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));

// let largest;

// if (a > b) {
//     if (a > c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b > c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }

// console.log(`The largest number is: ${largest}`);

/////////////////////////

// problem 14

// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));

// var regular;
// var overtime;
// var total;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// total = regular + overtime;

// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

////////////////////////////////////////////

// problem 15


// var weight = Number(prompt("Enter your weight in kg:"));
// var height = Number(prompt("Enter your height in m :"));

// var bmi = weight / (height * height);

// var category;

// if (bmi < 18.5) {
//     category = "Underweight";
// } else if (bmi < 25) {
//     category = "Normal weight";
// } else if (bmi < 30) {
//     category = "Overweight";
// } else {
//     category = "Obese";
// }

// console.log(`BMI: ${bmi} - ${category}`);

/////////////////////////////////////////////

// problem 16

// var amount = Number(prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);

////////////////////////////////////////////

// problem 17

// var currentBalance = 500;

// var operation = Number(prompt(
//     "Choose operation:\n1: Balance\n2: Withdraw\n3: Deposit"
// ));

// var amount;

// switch (operation) {

//     case 1:
//         console.log(`Your balance is: $${currentBalance}`);
//         break;

//     case 2:
//         amount = Number(prompt("Enter withdraw amount:"));

//         if (amount > 0 && amount <= currentBalance) {
//             currentBalance = currentBalance - amount;

//             console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
//         } else {
//             console.log("Invalid amount ");
//         }
//         break;

//     case 3:
//         amount = Number(prompt("Enter deposit amount:"));

//         if (amount > 0) {
//             currentBalance = currentBalance + amount;

//             console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
//         } else {
//             console.log("Invalid amount!");
//         }
//         break;

//     default:
//         console.log("Invalid operation!");
// }

/////////////////////////////////////////////////

// problem 18 

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");

//     } else if (i % 3 === 0) {
//         console.log("Fizz");

//     } else if (i % 5 === 0) {
//         console.log("Buzz");

//     } else {
//         console.log(i);
//     }

// }

///////////////////////////////////////

// problem 19 

// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {

//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }

//     console.log(stars);
// }

/////////////////////////////////////////////////////////////////

// problem 20

var num = window.prompt("Enter a number:");

var sum = 0;

for (var i = 0; i < num.length; i++) {
    sum += Number(num[i]);
}

console.log(`Sum of digits: ${sum}`);