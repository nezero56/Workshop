// For loop

for (let i = 0; i <=20; i++) {
    if(i % 2 == 0) {
        console.log(i); // even numbers
    }
}


// 
let fruits = ["apple", "banana", "orange", "grape"];
 for (let i =0; i < fruits.length; i++) {

    console.log(fruits[i]);
 }

 // A simple countdown 

 for (let i = 5; i >= 0; i--) {
    console.log(i);
 }

 // While loop
 //The condition must be be true for the loop to run but without the expected outcomes
 // while (condition) {
    // code to be executed
// }    

let roll = 1;

while (roll !== 6) {
    roll = Math.floor(Math.random() * 6) + 1; 
    console.log("you rolled: " + roll);
}

console.log("Rolled a six!");

let count = 1;
while (count<=5){
    console.log(count);
    count++;//increment 
}
  //while pin 

  let correctPin = "1234";
  let enteredPin = prompt(" Enter your pin: ");

while (enteredPin !== correctPin){
   
    console.log("correctPin is " + enteredPin);
   // break
}

    console.log("Pin is correct!");




