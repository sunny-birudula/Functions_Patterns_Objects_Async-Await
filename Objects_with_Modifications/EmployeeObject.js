let employee = {
    name: "Kiran",
    age: 28,
    department: "IT"
};

// adding properties
employee.role = "Backend Developer";
employee.salary = 50000;
employee.isPermanent = true;
console.log(employee);

// updating existing property
employee.age = 29;
employee.department = "DevOps";
console.log(employee);

// checking data types
console.log(typeof employee.name);    
console.log(typeof employee.salary);      
console.log(typeof employee.isPermanent); 
