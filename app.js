// alert("Welcome umer")
// chapter 6-9   Maths Expressions
// Question 01
// var number = 10;
// document.write("Result" + "<br>");
// document.write("The value of number is: " + number + "<br>");

// ++number;
// document.write("The value of ++number is: " + number + "<br>");
// document.write("Now the value of number is: " + number + "<br>");

// document.write("The value of number++ is: " + number + "<br>");
// number++;
// document.write("Now the value of number is: " + number + "<br>");

// --number;
// document.write("The value of --number is: " + number + "<br>");
// document.write("Now the value of number is: " + number + "<br>");

// document.write("The value of number-- is: " + number + "<br>");
// number--;
// document.write("Now the value of number is: " + number + "<br>");

// Question 02
// var a = 2,  b = 1;
// var result = --a - --b + ++b + b--;
// document.write(result);
// document.write(--a);
// document.write(--a - --b);
// document.write(--a - --b + ++b);
// document.write(--a - --b + ++b + b--)
// document.write("a = "+--a + "<br>")
// document.write( `b = ${--b + ++b + b--} <br>`)
// document.write( `result is ${--a - --b + ++b + b--}`)

// Question 03
// var userInput = prompt("ENter your Name");
// document.write("Welcome " + userInput);

// Question 04 Empty
// Question 05
// var table = prompt("Enter your Number", 5);
// document.write(` ${table} x 1 = ${table * 1} <br>`);
// document.write(` ${table} x 2 = ${table * 2} <br>`);
// document.write(` ${table} x 3 = ${table * 3} <br>`);
// document.write(` ${table} x 4 = ${table * 4} <br>`);
// document.write(` ${table} x 5 = ${table * 5} <br>`);
// document.write(` ${table} x 6 = ${table * 6} <br>`);
// document.write(` ${table} x 7 = ${table * 7} <br>`);
// document.write(` ${table} x 8 = ${table * 8} <br>`);
// document.write(` ${table} x 9 = ${table * 9} <br>`);
// document.write(` ${table} x 10 = ${table * 10} <br>`);

// Question 06
// var english = +prompt("ENter your English marks");
// var maths = +prompt("ENter your Maths marks");
// var urdu = +prompt("ENter your Urdu marks");
// var totalMarksEachSubject1 = 100;
// var totalMarksEachSubject2 = 100;
// var totalMarksEachSubject3 = 100;
// var totalMarks = 300;
// var obtainedMarksAdd = english + maths + urdu;
// var percentage = (obtainedMarksAdd / totalMarks) * 100;
// var percentage1 = (obtainedMarksAdd / totalMarksEachSubject1) * 100;
// var percentage2 = (obtainedMarksAdd / totalMarksEachSubject2) * 100;
// var percentage3 = (obtainedMarksAdd / totalMarksEachSubject3) * 100;
// document.write(
//         `
//         <h2>Suject Total Marks Obtained Marks percentage</h2>
//             <table border="" width="60%">
//                 <tr>
//                     <td width ="15%">English</td>
//                     <td>${totalMarksEachSubject1}</td>
//                     <td>${english}</td>
//                     <td>${english}%</td>
//                 </tr>
//                 <tr>
//                     <td width ="15%">Maths</td>
//                     <td>${totalMarksEachSubject2}</td>
//                     <td>${maths}</td>
//                     <td>${maths}%</td>
//                 </tr>
//                 <tr>
//                     <td width ="15%">Urdu</td>
//                     <td>${totalMarksEachSubject3}</td>
//                     <td>${urdu}</td>
//                     <td>${urdu}%</td>
//                 </tr>
//                 <tr>
//                     <th rowspan = "2"colspan="2">${totalMarks}</th>
//                     <th>${obtainedMarksAdd}</th>
//                     <th>${percentage .toFixed(2)}%</th>
//                 </tr>
//             </table>
//         `
// )
// Question 07  empty

// Chapter 9-11 using input & conditional statement
// Quesion 01
// var userCity = prompt("Enter your City")
// if (userCity === "karachi") {
//     document.write("Welcome to city of lights")
// }else{
//     document.write("Please enter karachi to continue.")
// }

// Quesion 02
// var userGender = prompt("Enter your Gender");
// if (userGender === "male") {
//   document.write("Good Morning Sir. ");
// } else if (userGender === "female") {
//   document.write("Good Morning Ma'am. ");
// } else {
//   document.write("invalid gender");
// }

// Quesion 03
// var userInput = prompt("Enter your color of road traffic signal");
// if (userInput === "Red") {
//   document.write("Must Stop");
// } else if (userInput === "Yellow") {
//   document.write("Ready to move");
// } else if (userInput === "Green") {
//   document.write("Move Now");
// } else {
//   document.write("invalid color of traffic signal");
// }

// Quesion 04
// var userFuel = Number(prompt("Enter a Fuel in car "));
// if (userFuel < 25) {
//   document.write("Please refill the fuel in your car!");
// } else {
//   document.write("Happy driving!");
// }

// Quesion 05
// Part a
// var a = 4;
// if (++a === 5) {
//   document.write("give condition for variable a is true");//true
// }

// Part b
// var b = 82;
// if (b++ === 83) {
//   document.write("give condition for variable b is true"); //false
// }

// Part c
// var c = 12;
// if (c++ === 13) {
//   document.write("condition 1 is true"); //false
// }

// if (c === 13) {
//   document.write("condition 2 is true"); //true
// }
// if (++c < 14) {
//   document.write("condition 3 is true"); //false
// }
// if (c === 14) {
//   document.write("condition 3 is true"); //true
// }

// Part d
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === materialCost + laborCost) {
//   document.write("The cost equal to is true ");
// }
// Part e
// if (true) {
//   alert("True");//true
// }
// if (false) {
//   alert("false");//false
// }

// Part f
// if ("car" < "cat") {
//   document.write("car is smaller than cat"); //true
// }

// Quesion 06
// var english = Number(prompt("Enter English Marks "));
// var urdu = Number(prompt("Enter Urdu Marks "));
// var maths = Number(prompt("Enter Maths Marks "));
// var totalMarks = 300;
// var obtainedMarksAdd = english + urdu + maths;
// var percentage = (obtainedMarksAdd / totalMarks) * 100;
// var grade;
// document.write("<h1>Marks Sheet</h1>" + "<br>");
// document.write("Total Marks " + totalMarks + "<br>");
// document.write("obtained Marks " + obtainedMarksAdd + "<br>");
// document.write("Percentage " + percentage.toFixed(2) + "%" + "<br>");
// if (percentage >= 80) {
//   document.write("Grade: " + "A-one" + "<br>");
//   document.write("Remarks: " + "Excellent");
// } else if (percentage >= 70) {
//   document.write("Grade: " + "A" + "<br>");
//   document.write("Remarks: " + "Good");
// } else if (percentage >= 60) {
//   document.write("Grade: " + "B" + "<br>");
//   document.write("Remarks: " + "You need to improve");
// } else if (percentage < 60) {
//   document.write("Grade: " + "F" + "<br>");
//   document.write("Remarks: " + "Sorry");
// } else {
//   document.write("invalid number");
// }

// Quesion 07
// var userGame = Number(prompt("Guess the secret number"));
// var secretNumber = 3;
// if (userGame === secretNumber) {
//   document.write("Bingo! Correct Answer");
// } else if (userGame === secretNumber - 1 || userGame === secretNumber + 1) {
//   document.write("Close enough to the correct answer");
// } else {
//   document.write("No wrong answer");
// }

// Quesion 08
// var userInput = Number(
//   prompt("Enter a number to check if it is divisible by 3"),
// );
// if (userInput % 3 === 0) {
//   document.write("The Number is divisible by 3");
// } else {
//   document.write("The Number is Not divisible by 3");
// }
// Quesion 09
// var userNumber = +prompt("Enter your number");
// if (userNumber % 2 === 0) {
//   document.write("Even number");
// } else {
//   document.write("Odd number");
// }

// Quesion 10
// var temperature = +prompt("Enter your Temperature");
// if (temperature > 40) {
//   document.write("It is too hot outside.");
// } else if (temperature > 30) {
//   document.write("The weather today is Normal.");
// } else if (temperature > 20) {
//   document.write("Today's weather is cool.");
// } else {
//   document.write("OMG! Today's weather is so cool.");
// }

// Quesion 11
// var first = Number(prompt("ENter your first number "));
// var second = Number(prompt("ENter your second number "));
// var operator = prompt("Enter your operator\n+\n-\n*\n/\n%");
// if (operator === "+") {
//   document.write(first + second);
// } else if (operator === "-") {
//   document.write(first - second);
// } else if (operator === "*") {
//   document.write(first * second);
// } else if (operator === "/") {
//   document.write(first / second);
// } else if (operator === "%") {
//   document.write(first % second);
// } else {
//   document.wr("invalid operator");
// }
