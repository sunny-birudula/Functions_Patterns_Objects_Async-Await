let mobile = {
    brand: "Samsung",
    model: "Galaxy M32",
    price: 18000
};

// Add new properties
mobile.ram = "6GB";
mobile.storage = "128GB";
mobile.is5G = false;

// Update existing properties
mobile.price = 20000;
mobile.is5G = true;

// Output object
console.log(mobile);

// Check data types
console.log(typeof mobile.brand);   // string
console.log(typeof mobile.price); // number
console.log(typeof mobile.is5G); / boolean