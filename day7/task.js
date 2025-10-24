//task 79//
// // Constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Creating multiple instances
const person1 = new Person("Alice", 30);
const person2 = new Person("Bob", 25);
const person3 = new Person("Charlie", 40);

// Displaying the instances
console.log(person1); 
console.log(person2); 
console.log(person3);
//task 80//
function Person(name, age) {
  this.name = name;
  this.age = age;

  // Method to return a greeting
  this.greet = function() {
    return `Hello, my name is ${this.name} and I'm ${this.age} years old.`;
  };
}

// Example usage
const person4 = new Person("Alice", 30);
console.log(person4.greet()); // Output: Hello, my name is Alice and I'm 30 years old.
//task 81//
function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;

  // Method to display car details
  this.getDetails = function() {
    return `${this.year} ${this.brand} ${this.model}`;
  };
}

// Creating instances
const car4 = new Car("Toyota", "Corolla", 2020);
const car2 = new Car("Tesla", "Model S", 2023);

// Displaying details
console.log(car4.getDetails()); // Output: 2020 Toyota Corolla
console.log(car2.getDetails()); // Output: 2023 Tesla Model S



  // Method to display car info
  this.getDetails = function() {
    return `${this.year} ${this.brand} ${this.model} - ${this.condition}`;
  };


// Creating instances
const car6 = new Car("Toyota", "Camry", 2005);
const car8 = new Car("Tesla", "Model Y", 2022);

console.log(car6.getDetails()); // Output: 2005 Toyota Camry - Used
console.log(car8.getDetails()); // Output: 2022 Tesla Model Y - New
//task 84//
function BankAccount(accountNumber, balance) {
  this.accountNumber = accountNumber;
  this.balance = balance;

  // Method to deposit money
  this.deposit = function(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited $${amount}. New balance: $${this.balance}`);
    } else {
      console.log("Deposit amount must be positive.");
    }
  };

  // Method to withdraw money
  this.withdraw = function(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
    } else {
      console.log("Invalid withdrawal amount.");
    }
  };

  // Method to display account info
  this.getInfo = function() {
    return `Account Number: ${this.accountNumber}, Balance: $${this.balance}`;
  };
}

// Example usage
const account1 = new BankAccount("123456789", 500);
console.log(account1.getInfo()); // Initial info
account1.deposit(200);           // Deposit money
account1.withdraw(100);          // Withdraw money
console.log(account1.getInfo()); // Final info
//task 86//
function Student(name, grades) {
  this.name = name;
  this.grades = grades || [];

  // Method to calculate average grade
  this.getAverage = function() {
    if (this.grades.length === 0) return 0;
    const sum = this.grades.reduce((total, grade) => total + grade, 0);
    return sum / this.grades.length;
  };
}

// Example usage
const student1 = new Student("Alice", [85, 90, 78, 92]);
console.log(`${student1.name}'s average grade: ${student1.getAverage()}`);
//task 88//
function Book(title, author, price) {
  this.title = title;
  this.author = author;
  this.price = price;
}
const book1 = new Book("The Alchemist", "Paulo Coelho", 15.99);
const book2 = new Book("1984", "George Orwell", 9.99);
const book3 = new Book("Sapiens", "Yuval Noah Harari", 22.50);
const book4 = new Book("The Hobbit", "J.R.R. Tolkien", 12.00);
const books = [book1, book2, book3, book4];
// Filter books priced below $15
const affordableBooks = books.filter(book => book.price < 15);

// Display filtered books
affordableBooks.forEach(book => {
  console.log(`${book.title} by ${book.author} - $${book.price}`);
});
//task 89//
function Employee(name, position) {
  this.name = name;
  this.position = position;
}

Employee.prototype.getDetails = function() {
  return `${this.name} works as a ${this.position}.`;
};
function Manager(name, position, department) {
  // Inherit properties from Employee
  Employee.call(this, name, position);
  this.department = department;
}

// Inherit methods from Employee
Manager.prototype = Object.create(Employee.prototype);
Manager.prototype.constructor = Manager;

// Add Manager-specific method
Manager.prototype.getDepartment = function() {
  return `${this.name} manages the ${this.department} department.`;
};
const manager1 = new Manager("Alice", "Manager", "Sales");

console.log(manager1.getDetails());     // Output: Alice works as a Manager.
console.log(manager1.getDepartment());  // Output: Alice manages the Sales department.
//task 90//
function ShoppingCart() {
  this.products = [];

  // Add a product to the cart
  this.addProduct = function(product) {
    this.products.push(product);
    console.log(`${product.name} added to cart.`);
  };

  // Remove a product by name
  this.removeProduct = function(productName) {
    const index = this.products.findIndex(p => p.name === productName);
    if (index !== -1) {
      const removed = this.products.splice(index, 1)[0];
      console.log(`${removed.name} removed from cart.`);
    } else {
      console.log(`Product "${productName}" not found in cart.`);
    }
  };

  // Calculate total price
  this.getTotalPrice = function() {
    return this.products.reduce((total, product) => total + product.price, 0);
  };
}
// Sample products
const apple = { name: "Apple", price: 1.5 };
const bread = { name: "Bread", price: 2.0 };
const milk = { name: "Milk", price: 3.25 };

// Create a shopping cart
const cart = new ShoppingCart();

// Add products
cart.addProduct(apple);
cart.addProduct(bread);
cart.addProduct(milk);

// Remove a product
cart.removeProduct("Bread");

// Calculate total
console.log(`Total price: $${cart.getTotalPrice().toFixed(2)}`);
