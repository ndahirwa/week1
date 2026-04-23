// ── Product One ──────────────────────────────
const product1 = {
  name: "Indomie Noodles",
  category: "Food",
  price: 500,
  quantity: 8,
  minStockLevel: 10,
  discountRate: 0.15
};

// Print your product summary below
console.log(`Product: ${product1.name} (${product1.category})`);
console.log(`Price: ${product1.price} RWF | Quantity: ${product1.quantity} units`);
// ── Q7 Calculations ──────────────────────────────

// 1. Total stock value
const totalValue = product1.price * product1.quantity;
console.log(`Total stock value: ${totalValue} RWF`);

// 2. Discount amount (per unit)
const discountAmount = product1.price * product1.discountRate;
console.log(`Discount per unit: ${discountAmount} RWF`);

// 3. Discounted price
const discountedPrice = product1.price - discountAmount;
console.log(`Discounted price: ${discountedPrice} RWF`);
// ── Q8 Stock Status ──────────────────────────────
if (product1.quantity === 0) {
  console.log(`${product1.name}: OUT OF STOCK — Reorder immediately.`);
} else if (product1.quantity < product1.minStockLevel) {
  console.log(`${product1.name}: LOW STOCK — ${product1.quantity} units remaining.`);
} else if (product1.quantity <= 50) {
  console.log(`${product1.name}: Healthy stock — ${product1.quantity} units.`);
} else {
  console.log(`${product1.name}: Well stocked — ${product1.quantity} units.`);
}

// Test outputs (change product1.quantity temporarily):
// product1.quantity = 0 → Indomie Noodles: OUT OF STOCK — Reorder immediately.
// product1.quantity = 8 → Indomie Noodles: LOW STOCK — 8 units remaining.
// product1.quantity = 30 → Indomie Noodles: Healthy stock — 30 units.
// ── Product Two ──────────────────────────────
const product2 = {
  name: "Inyange Juice",
  category: "Beverage",
  price: 1400,
  quantity: 15,
  minStockLevel: 10,
  discountRate: 0.10
};

// Product summary
console.log(`Product: ${product2.name} (${product2.category})`);
console.log(`Price: ${product2.price} RWF | Quantity: ${product2.quantity} units`);

// Calculations
const product2TotalValue = product2.price * product2.quantity;
console.log(`Total stock value: ${product2TotalValue} RWF`);

const product2DiscountAmount = product2.price * product2.discountRate;
console.log(`Discount per unit: ${product2DiscountAmount} RWF`);

const product2DiscountedPrice = product2.price - product2DiscountAmount;
console.log(`Discounted price: ${product2DiscountedPrice} RWF`);

// Stock status
if (product2.quantity === 0) {
  console.log(`${product2.name}: OUT OF STOCK — Reorder immediately.`);
} else if (product2.quantity < product2.minStockLevel) {
  console.log(`${product2.name}: LOW STOCK — ${product2.quantity} units remaining.`);
} else if (product2.quantity <= 50) {
  console.log(`${product2.name}: Healthy stock — ${product2.quantity} units.`);
} else {
  console.log(`${product2.name}: Well stocked — ${product2.quantity} units.`);
}

// ── PRICE COMPARISON ──────────────────────────────
console.log("── PRICE COMPARISON ──");

if (product1.price < product2.price) {
  const difference = Math.abs(product1.price - product2.price);
  console.log(`Budget pick: ${product1.name}`);
  console.log(`${product1.name} is ${difference} RWF cheaper than ${product2.name}.`);
} else if (product2.price < product1.price) {
  const difference = Math.abs(product2.price - product1.price);
  console.log(`Budget pick: ${product2.name}`);
  console.log(`${product2.name} is ${difference} RWF cheaper than ${product1.name}.`);
} else {
  console.log("Both products are the same price.");
}
// ── Q10 Combined Alerts ──────────────────────────────

// Alert 1 — either is out of stock
if (product1.quantity === 0 || product2.quantity === 0) {
  if (product1.quantity === 0) {
    console.log(`${product1.name}: OUT OF STOCK — Urgent reorder needed!`);
  }
  if (product2.quantity === 0) {
    console.log(`${product2.name}: OUT OF STOCK — Urgent reorder needed!`);
  }
}

// Alert 2 — both are low
else if (product1.quantity < product1.minStockLevel && product2.quantity < product2.minStockLevel) {
  console.log(`ALERT: Both ${product1.name} and ${product2.name} are low. Restock immediately.`);
}

// Alert 3 — premium item at risk
else if (
  (product1.price > 1500 && product1.quantity < product1.minStockLevel) ||
  (product2.price > 1500 && product2.quantity < product2.minStockLevel)
) {
  console.log("PRIORITY ALERT: Premium item at risk — reorder urgently.");
}

// Alert 4 — all clear
else {
  console.log("Inventory status: all products OK.");
}
// ── Q11 Inventory Report ──────────────────────────────

// 1. Total products
const totalProducts = 2;

// 2. Combined total inventory value
const combinedValue = totalValue + product2TotalValue;

// 3. Most expensive item
let mostExpensiveName;
let mostExpensivePrice;

if (product1.price > product2.price) {
  mostExpensiveName = product1.name;
  mostExpensivePrice = product1.price;
} else if (product2.price > product1.price) {
  mostExpensiveName = product2.name;
  mostExpensivePrice = product2.price;
} else {
  mostExpensiveName = "Both products";
  mostExpensivePrice = product1.price; // same price
}

// 4. Low-stock count
let lowStockCount = 0;
if (product1.quantity < product1.minStockLevel) {
  lowStockCount++;
}
if (product2.quantity < product2.minStockLevel) {
  lowStockCount++;
}

// 5. Business insight (custom sentence)
const insight = "Indomie Noodles is below minimum stock. Restock before the next market day.";

// ── Report Output ──────────────────────────────
console.log("=".repeat(36));
console.log("=== KIGALI SHOP INVENTORY REPORT ===");
console.log(`Total products: ${totalProducts}`);
console.log(`Total inventory value: ${combinedValue} RWF`);
console.log(`Most expensive item: ${mostExpensiveName} (${mostExpensivePrice} RWF)`);
console.log(`Products needing restock: ${lowStockCount}`);
console.log("─".repeat(37));
console.log(`Insight: ${insight}`);
console.log("=".repeat(36));
