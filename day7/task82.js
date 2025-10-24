//task 83//
// function Car(brand, model, year) {
  this.brand = brand;
  this.model = model;
  this.year = year;

  // Dynamically modify a property based on the year
  if (year < 2010) {
    this.condition = "Used";
  } else {
    this.condition = "New";
  }

  // Method to display car info
  this.getDetails = function() {
    return `${this.year} ${this.brand} ${this.model} - ${this.condition}`;
  };


// Creating instances
const car1 = new Car("Toyota", "Camry", 2005);
const car2 = new Car("Tesla", "Model Y", 2022);

console.log(car1.getDetails()); // Output: 2005 Toyota Camry - Used
console.log(car2.getDetails()); // Output: 2022 Tesla Model Y - New
//task 85//
function BankAccount(accountNumber, balance) {
  this.accountNumber = accountNumber || "000000000";
  this.balance = balance || 0;

  this.getInfo = function() {
    return `Account Number: ${this.accountNumber}, Balance: $${this.balance}`;
  };
}

// Example usage
const account1 = new BankAccount(); // No parameters
console.log(account1.getInfo()); // Output: Account Number: 000000000, Balance: $0

const account2 = new BankAccount("123456789", 500);
console.log(account2.getInfo()); // Output: Account Number: 123456789, Balance: $500
