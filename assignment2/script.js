// Product Details
let name = "Laptop";
let basePrice = 600;
let discountPercent = 10;
let taxRate = 5;
let stockStatus = "in_stock";

//  Calculate Discounted Price
function calculateDiscountedPrice(price, discount) {
    return price - (price * discount / 100);
}

//  Calculate Tax
function calculateTax(price, taxRate) {
    return price * taxRate / 100;
}

//  Calculate Final Price
function calculateFinalPrice(price, discount, taxRate) {
    let discountedPrice = calculateDiscountedPrice(price, discount);
    let taxAmount = calculateTax(discountedPrice, taxRate);

    return discountedPrice + taxAmount;
}

//  Check Free Shipping
function isFreeShipping(finalPrice) {
    if (finalPrice >= 500) {
        return "Free Shipping";
    } else {
        return "Shipping: Rs.50";
    }
}

//  Check Stock Status
function getStockMessage(status) {
    if (status === "in_stock") {
        return "In Stock";
    } else if (status === "limited") {
        return "Limited Stock";
    } else if (status === "out_of_stock") {
        return "Out of Stock";
    } else {
        return "Invalid Stock Status";
    }
}

// Calling All Functions
let discountedPrice = calculateDiscountedPrice(basePrice, discountPercent);

let taxAmount = calculateTax(discountedPrice, taxRate);

let finalPrice = calculateFinalPrice(basePrice, discountPercent, taxRate);

let shipping = isFreeShipping(finalPrice);

let stockMessage = getStockMessage(stockStatus);

// Price Summary

console.log("Product Name: " + name);
console.log("Base Price: Rs." + basePrice);
console.log("Discount: " + discountPercent + "%");
console.log("Discounted Price: Rs." + discountedPrice);
console.log("Tax Rate: " + taxRate + "%");
console.log("Tax Amount: Rs." + taxAmount);
console.log("Final Price: Rs." + finalPrice);
console.log("Shipping: " + shipping);
console.log("Stock Status: " + stockMessage);
