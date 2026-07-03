// Task 1- spot the error


// Snippet A

// Runtime Error
// The code runs, but an error happens during execution.
// lastName is a number (42), so it doesn't have a first character.
// Correct code:

function getInitials(firstName, lastName) {
  return firstName[0].toUpperCase() + lastName[0].toUpperCase();
}

console.log(getInitials("Alice", "Brown"));


//  Snippet B 

// Syntax Error
// The closing parenthesis ')' is missing in the for loop.
// JavaScript cannot run the code until the syntax is fixed.
// Correct code:

const scores = [88, 92, 75, 60];
let total = 0;

for (let i = 0; i < scores.length; i++) {
  total += scores[i];
}

console.log("Total:", total);


// Snippet C

// Logical Error
// The code runs, but the average is calculated incorrectly.
// The sum should be divided by the number of elements in the array.
// Correct code:

function getAverage(numbers) {
  let sum = 0;

  for (let n of numbers) {
    sum += n;
  }

  return sum / numbers.length;
}

console.log(getAverage([10, 20, 30]));



// TASK 2 - ATM Withdrawal


function withdraw(balance, amount) {
  try {
    // Check if both values are numbers
    if (typeof balance !== "number" || typeof amount !== "number") {
      throw new TypeError("Balance and amount must be numbers.");
    }

    // Check if amount is greater than 0
    if (amount <= 0) {
      throw new RangeError("Amount must be greater than 0.");
    }

    // Check if there is enough money
    if (amount > balance) {
      throw new Error("Insufficient funds.");
    }

    // Success
    return `Withdrawal successful. Remaining: $${balance - amount}`;
  } catch (error) {
    return error.message;
  } finally {
    console.log("Transaction ended.");
  }
}

// Test cases
console.log(withdraw(500, "hundred")); // TypeError
console.log(withdraw(500, -50));       // RangeError
console.log(withdraw(500, 600));       // Error
console.log(withdraw(500, 200));       // Success




// TASK 3 - Shopping Cart Validator

function addToCart(productName, quantity, price) {
  // Check product name
  if (typeof productName !== "string") {
    throw new TypeError("Product name must be a string.");
  }

  if (productName.length < 2) {
    throw new Error("Product name must contain at least 2 characters.");
  }

  // Check quantity
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    throw new RangeError("Quantity must be a whole number between 1 and 99.");
  }

  // Check price
  if (typeof price !== "number" || price <= 0) {
    throw new RangeError("Price must be a positive number.");
  }

  // Calculate total price
  const total = quantity * price;

  return `Added ${quantity}x ${productName} — Total: $${total.toFixed(2)}`;
}

// =======================
// Test Cases
// =======================

try {
  console.log(addToCart(123, 2, 9.99));
} catch (error) {
  console.error(error.message);
}

try {
  console.log(addToCart("A", 2, 9.99));
} catch (error) {
  console.error(error.message);
}

try {
  console.log(addToCart("Notebook", 0, 9.99));
} catch (error) {
  console.error(error.message);
}

try {
  console.log(addToCart("Notebook", 3, -5));
} catch (error) {
  console.error(error.message);
}

try {
  console.log(addToCart("Notebook", 3, 9.99));
} catch (error) {
  console.error(error.message);
}




// ==========================================
// TASK 4 - Food Delivery Tracker
// ==========================================

const orders = [
  { id: 1, customer: "Sara", item: "Pizza", eta: 25, status: "on the way" },
  { id: 2, customer: "Karim", item: "Sushi", eta: 75, status: "on the way" },
  { id: 3, customer: "Leila", item: "Burger", eta: 40, status: "cancelled" },
  { id: 4, customer: "Omar", item: "Tacos", eta: 90, status: "on the way" },
  { id: 5, customer: "Nour", item: "Salad", eta: 20, status: "delivered" },
];

// Display all orders in a table
console.table(orders);

// Check each order
for (let order of orders) {

  // Warn if ETA is more than 60 minutes
  if (order.eta > 60) {
    console.warn(
      `Order #${order.id} for ${order.customer} — ETA ${order.eta} min (too long!)`
    );
  }

  // Error if order is cancelled
  if (order.status === "cancelled") {
    console.error(
      `Order #${order.id} for ${order.customer} has been CANCELLED`
    );
  }

  // Log delivered orders
  if (order.status === "delivered") {
    console.log(
      `Order #${order.id} delivered to ${order.customer}. Enjoy your ${order.item}!`
    );
  }

}