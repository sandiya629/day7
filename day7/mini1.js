function Employee(name, position, salary) {
  this.name = name;
  this.position = position;
  this.salary = salary;

  // Method to increase salary
  this.increaseSalary = function(amount) {
    if (amount > 0) {
      this.salary += amount;
    }
  };
}
const employees = [
  new Employee("Alice", "Developer", 5000),
  new Employee("Bob", "Designer", 4500),
  new Employee("Charlie", "Manager", 6000)
];

// Example: Increase salary for Alice
employees[0].increaseSalary(500);
