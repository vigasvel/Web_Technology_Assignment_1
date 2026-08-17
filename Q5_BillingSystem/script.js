// U21CS501 - Assignment I - Q5
// Supermarket Bill Generator
// Demonstrates: Variables, Data Types, Literals, Operators, Statements, Functions

// User-defined function to calculate amount for a single product
function calculateProductAmount(quantity, unitPrice) {
  return quantity * unitPrice; // arithmetic operator *
}

// User-defined function to apply discount based on total
function applyDiscount(total) {
  const DISCOUNT_RATE = 0.10; // numeric literal, constant
  // Selection statement
  if (total > 2000) {
    const discountAmount = total * DISCOUNT_RATE;
    const finalAmount = total - discountAmount;
    return { discountApplied: true, discountAmount: discountAmount, finalAmount: finalAmount };
  } else {
    return { discountApplied: false, discountAmount: 0, finalAmount: total };
  }
}

// Main function triggered by the Generate Bill button
function generateBill() {
  // Reading inputs - Data Type conversion from string to number
  const products = [
    { name: "Product 1", qty: Number(document.getElementById("qty1").value), price: Number(document.getElementById("price1").value) },
    { name: "Product 2", qty: Number(document.getElementById("qty2").value), price: Number(document.getElementById("price2").value) },
    { name: "Product 3", qty: Number(document.getElementById("qty3").value), price: Number(document.getElementById("price3").value) }
  ];

  let grandTotal = 0; // variable initialised with literal 0
  let rowsHtml = "";

  // Iteration statement - for-of loop
  for (const product of products) {
    const amount = calculateProductAmount(product.qty, product.price); // function call
    grandTotal += amount; // compound assignment operator
    rowsHtml += `<tr><td>${product.name}</td><td>${product.qty}</td><td>₹${product.price}</td><td>₹${amount.toFixed(2)}</td></tr>`;
  }

  const billResult = applyDiscount(grandTotal); // function call returning an object

  const discountLine = billResult.discountApplied
    ? `<p class="discount">10% Discount Applied: -₹${billResult.discountAmount.toFixed(2)}</p>`
    : `<p class="no-discount">No discount applied (total ≤ ₹2000)</p>`;

  document.getElementById("billOutput").innerHTML = `
    <table>
      <tr><th>Product</th><th>Qty</th><th>Unit Price</th><th>Amount</th></tr>
      ${rowsHtml}
    </table>
    <p>Subtotal: <strong>₹${grandTotal.toFixed(2)}</strong></p>
    ${discountLine}
    <p class="final-amount">Final Payable Amount: ₹${billResult.finalAmount.toFixed(2)}</p>
  `;
}
