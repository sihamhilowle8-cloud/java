// function greetcustomer(name){
// return "welcome,"+name+"!";
// } 
//  console.log(greetcustomer("sihaam"));
//   console.log(greetcustomer("rueyda"));
//    console.log(greetcustomer("zahra"));


// function calculateTotal(price, quantity) {
//     return price * quantity;
// }

// console.log(calculateTotal(10, 3));
// console.log(calculateTotal(20, 2));


// function calculateAverage(java, calculas, hardwere) {
//     return (java + calculas + hardwere) / 3;
// }

// console.log(calculateAverage(80, 90, 70));
// console.log(calculateAverage(60, 75, 85));


// function calculatePay(hoursWorked, hourlyRate) {
//     return hoursWorked * hourlyRate;
// }

// console.log(calculatePay(8, 10));

// function deliveryMessage(customerName, city = "Nairobi") {
//     return "Hello " + customerName + ", your delivery is going to " + city;
// }
// console.log(deliveryMessage("Ali", "Mogadishu"));
// console.log(deliveryMessage("Amina"));


// const calculateServiceCharge = function(bill) {
//     return bill * 0.10;
// };
// console.log(calculateServiceCharge(100));
// console.log(calculateServiceCharge(200));


// const canRegister = function(age) {
//     return age >= 12;
// };
// console.log(canRegister(15));
// console.log(canRegister(10));


// const calculateDiscount = function(price, discount) {
//     return price - (price * discount / 100);
// };

// console.log(calculateDiscount(100, 20));
// console.log(calculateDiscount(200, 10));


// const kilometersTometers =km => km *1000;
// console.log(kilometersTometers(5));


// const splitBill = (totalBill, numberOfFriends) => {
//     if (numberOfFriends <= 0) {
//         return "Error: Invalid number of friends";
//     }

//     return totalBill / numberOfFriends;
// };

// console.log(splitBill(100, 4));
// console.log(splitBill(100, 0));



// function area1(length, width) {
//     return length * width;
// }

// const area2 = function(length, width) {
//     return length * width;
// };

// const area3 = (length, width) => length * width;

// console.log(area1(5, 4));
// console.log(area2(5, 4));
// console.log(area3(5, 4));


// const storeName = "My Store";

// function welcome() {
//     return "Welcome to " + storeName;
// }

// function receipt() {
//     return "Receipt from " + storeName;
// }

// console.log(welcome());
// console.log(receipt());


// function calculateDailyPay() {
//     let dailyPay = 100;
//     return dailyPay;
// }

// console.log(calculateDailyPay());

// console.log(dailyPay); // Error


// function calculateOrder(total) {
//     if (total >= 5000) {
//         let discount = total * 0.10;
//         return total - discount;
//     }

//     return total;
// }

// console.log(calculateOrder(6000));
// console.log(calculateOrder(3000));


// let deliveryFee = 200;

// function promotionalOrder() {
//     let deliveryFee = 100;
//     console.log(deliveryFee);
// }

// promotionalOrder();
// console.log(deliveryFee);


// function checkStock() {
//     if (true) {
//         var message1 = "In stock";
//         let message2 = "Available";
//     }

//     console.log(message1);
//     // console.log(message2); // Error
// }

// checkStock();


// function showTickets(count) {
//     for (let i = 1; i <= count; i++) {
//         console.log(i);
//     }

//     // console.log(i); // Error
// }

// showTickets(5);


// const TAX_RATE = 0.16;

// function calculateOrder(subtotal, deliveryFee) {
//     let tax = subtotal * TAX_RATE;
//     let total = subtotal + tax + deliveryFee;

//     return total;
// }

// console.log(calculateOrder(1000, 100));
// console.log(calculateOrder(2000, 200));


// function calculateDailySales(...sales) {
//     let total = 0;

//     for (let sale of sales) {
//         total += sale;
//     }

//     return total;
// }

// console.log(calculateDailySales(100, 200));
// console.log(calculateDailySales(10, 20, 30, 40, 50));
// console.log(calculateDailySales());



// const cardPayment = function(amount) {
//     return amount + (amount * 0.02);
// };

// const cashPayment = function(amount) {
//     return amount;
// };

// function processPayment(amount, calculation) {
//     return calculation(amount);
// }

// console.log(processPayment(100, cardPayment));
// console.log(processPayment(100, cashPayment));


// const prices = [100, 200, 300];

// const discountedPrices = prices.map(price => {
//     return price * 0.85;
// });

// console.log(prices);
// console.log(discountedPrices);


// function findPassedStudents(students, passMark) {
//     return students.filter(student => {
//         return student.score >= passMark;
//     });
// }

// const students = [
//     { name: "c/rahman", score: 80 },
//     { name: "sumayo", score: 60 },
//     { name: "salmo", score: 45 }
// ];

// console.log(findPassedStudents(students, 50));
// console.log(findPassedStudents(students, 70));


// function createDepartmentGreeter(department) {
//     return employee => {
//         return "Welcome " + employee + " to " + department;
//     };
// }

// const salesGreeter = createDepartmentGreeter("Sales");
// const itGreeter = createDepartmentGreeter("IT");

// console.log(salesGreeter("maxamed"));
// console.log(itGreeter("sihaam"));


// function createTicketCounter() {
//     let counter = 0;

//     return function() {
//         counter++;
//         return counter;
//     };
// }

// const desk1 = createTicketCounter();
// const desk2 = createTicketCounter();

// console.log(desk1());
// console.log(desk1());
// console.log(desk2());
// console.log(desk1());
// console.log(desk2());




// const storeName = "My Store";
// const TAX_RATE = 0.16;

// function checkout(cart, discountPercent = 0) {


//     const calculateItemTotal = function(item) {
//         return item.price * item.quantity;
//     };

    
//     let subtotal = cart.reduce(function(sum, item) {
//         return sum + calculateItemTotal(item);
//     }, 0);

    
//     const calculateDiscount = amount =>
//         amount * discountPercent / 100;


//     let discountAmount = calculateDiscount(subtotal);

//     let discountedSubtotal = subtotal - discountAmount;

//     let tax = discountedSubtotal * TAX_RATE;

//     let finalTotal = discountedSubtotal + tax;

//     let deliveryMessage = "Delivery fee applies";

    
//     if (discountedSubtotal >= 5000) {
//         let message = "Congratulations! Free delivery";
//         deliveryMessage = message;
//     }


//     return {
//         store: storeName,
//         subtotal: subtotal,
//         discountAmount: discountAmount,
//         tax: tax,
//         finalTotal: finalTotal,
//         deliveryMessage: deliveryMessage
//     };
// }


// const cart1 = [
//     { name: "Laptop", price: 4000, quantity: 1 },
//     { name: "Mouse", price: 1000, quantity: 2 }
// ];

// const cart2 = [
//     { name: "Book", price: 1000, quantity: 2 }
// ];

// const cart3 = [];

// // Function calls
// console.log(checkout(cart1, 10));
// console.log(checkout(cart2));
// console.log(checkout(cart3));

