// ── Q1 Product Label ──────────────────────────────
const productName = "Indomie Noodles";
const category = "Food";
const price = 500;
let quantity = 20;
let inStock = true;

console.log(productName);
console.log(category);
console.log(price);
console.log(quantity);
console.log(inStock);
console.log(typeof price);

// ── Q2 Price Tag ──────────────────────────────────
console.log(`${productName} (${category}) — ${price} RWF per unit`);
console.log(`${quantity} units in stock. In stock: ${inStock}`);
const totalValue = price * quantity;   // <-- keep this line!
console.log(`Total value: ${totalValue} RWF`);

// ── Q3 The Numbers Game ───────────────────────────
console.log(price > 1000);             // 1. Is price above 1000?
console.log(quantity === 20);          // 2. Is quantity exactly 20?
console.log(quantity !== 0);           // 3. Is quantity not equal to 0?

const remainder = totalValue % 3;      // 4. Remainder after splitting 3 ways
console.log(`Remainder after splitting 3 ways: ${remainder} RWF`);

const priceWithTax = price * 1.10;     // 5. Price including 10% tax
console.log(`Price including 10% tax: ${priceWithTax} RWF`);
// ── Q4 Stock Checker ──────────────────────────────
if (quantity === 0) {
  console.log("CRITICAL: Out of stock. Reorder immediately.");
} else if (quantity < 10) {
  console.log("WARNING: Low stock. Consider reordering.");
} else if (quantity <= 50) {
  console.log("OK: Healthy stock level.");
} else {
  console.log("FULL: Warehouse well stocked.");
}

// Test outputs (change quantity temporarily):
// quantity = 0 → CRITICAL: Out of stock. Reorder immediately.
// quantity = 5 → WARNING: Low stock. Consider reordering.
// quantity = 100 → FULL: Warehouse well stocked.
// ── Q5 Product Object ──────────────────────────────
const product = {
  name: "Indomie Noodles",
  category: "Food",
  price: 500,
  quantity: 20,
  inStock: true
};

// 1. Print each property on its own line
console.log(product.name);
console.log(product.category);
console.log(product.price);
console.log(product.quantity);
console.log(product.inStock);

// 2. Print a formatted summary sentence
console.log(`${product.name} (${product.category}) — ${product.price} RWF, ${product.quantity} units in stock.`);

// 3. Promotion: update the price to 20% less
product.price = product.price * 0.8;

// 4. Print the new price
console.log(`Promotion price: ${product.price} RWF`);
