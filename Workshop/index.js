
// CHALLENGE 1: Bus Fare Eligibility


let ticketPrice = 500;
let userBalance = 1000;
let userAge = 20;
let ticketPayment = userBalance - ticketPrice;

console.log("The payment made by the user is " + ticketPayment + " RWF");
console.log("The user's age is allowed: " + (userAge > 12));
console.log("Boarding allowed: " + (userAge > 12 && userBalance >= ticketPrice));

// CHALLENGE 2: Online Store Discount


let maize = 25;
let banana = 25;
let orange = 25;
let isMember = true;
let totalPrice = maize + banana + orange;
let discountApplies = totalPrice > 100 && isMember;

console.log("The total price: $" + totalPrice);
console.log("Discount applies? " + discountApplies);

let discount = totalPrice * 0.10;
let finalPrice = totalPrice - discount;

console.log("The final price is: $" + finalPrice);




// CHALLENGE 3: Student Pass / Fail System

let studentScore = 50;
let distinctionScore = 85;
let attendance = 74;

console.log("Will student pass? " + (studentScore >= 50 && attendance >= 75));
console.log("Is student in distinction? " + (distinctionScore >= 85));


// CHALLENGE 4: Phone Battery

let batteryPercentage = 50;
let batteryDrain = 1;
let batteryAfterUsage = batteryPercentage - batteryDrain;
let isChargerConnected = true;

console.log("Battery after use: " + batteryAfterUsage + "%");

let warning = batteryAfterUsage < 20 || !isChargerConnected;

console.log("Warning — please charge your phone: " + warning);


// CHALLENGE 5: Cinema Ticket Pricing


let adultTicketPrice = 10;
let childTicketPrice = 5;
let adultCount = 2;
let childCount = 3;
let totalTicketPrice = (adultTicketPrice * adultCount) + (childTicketPrice * childCount);
let isWeekend = true;
let cinemaDiscount = (totalTicketPrice > 5 && isWeekend) ? totalTicketPrice * 0.15 : 0;
let finalTicketPrice = totalTicketPrice - cinemaDiscount;

console.log("Total ticket price: " + totalTicketPrice + " RWF");
console.log("Discount applied: " + cinemaDiscount + " RWF");
console.log("Final price after discount: " + finalTicketPrice + " RWF");



// CHALLENGE: Gym Access System


let hasMembership = true;
let gymUserAge = 17;
let gymCapacity = 40;
let maximumCapacity = 50;

console.log("Can user enter? " + (hasMembership && gymUserAge >= 16 && gymCapacity < maximumCapacity));


// CHALLENGE 7: Internet Data Usage

let monthlyLimit = 50;
let dataUsage = 20;
let isPremium = true;
let downloadSpeed = 0.5 * 100;
let reducedSpeed = downloadSpeed - 1;
let remainingData = monthlyLimit - dataUsage;

console.log("Remaining data: " + remainingData + " GB");
console.log("Speed after reduction: " + reducedSpeed + " Mbps");


// CHALLENGE 8: Game Level Unlock System

let score = 2000;
let lives = 3;
let coinsCollected = 30;

console.log("Are you qualified? " + (score >= 1000 && lives > 0 && coinsCollected >= 50));



// CHALLENGE 9: Food Delivery Fee Calculator

let baseDeliveryFee = 2000;
let burger = 2500;
let pizza = 3000;
let deliveryPremium = true;
let totalOrderPrice = burger + pizza;
let freeDelivery = totalOrderPrice > 1500 || deliveryPremium;
let deliveryFee = freeDelivery ? 0 : baseDeliveryFee;

console.log("Total order amount: " + totalOrderPrice + " RWF");
console.log("Free delivery? " + freeDelivery);
console.log("Delivery fee: " + deliveryFee + " RWF");



// CHALLENGE 10: Event Entry System


let eventTicketPrice = 30;
let hasIdVerification = true;
let eventAge = 21;
let hasTicket = true;
let passCheck = hasTicket && eventTicketPrice === 30;

console.log("User can enter? " + (passCheck && hasIdVerification && eventAge >= 18));