/*
WEB_U1B2 — JavaScript Strings + Numbers
Pair Programming Lab: Strings & Numbers Boot Camp (NO FUNCTIONS YET)
Names: Nery

Instructions:
- Complete each TODO (no functions in this lab).
- Run often and compare your output to the “EXPECTED OUTPUT” comments.
- Keep your code readable: small steps, good variable names.

Roles (switch halfway)
Driver: types, runs the code, shares screen/keyboard
Navigator: reads instructions, watches for mistakes, explains “why”
(Optional 3rd) Coach: tests edge cases, keeps time

0–3 min: Assign roles, create file, run it once.
3–20 min: Complete Parts A–C.
20 min: Switch Driver/Navigator.
20–37 min: Complete Parts D–E.
37–40 min: Clean up: confirm output matches expected, add names, push to GitHub.

Each person will turn in a complete copy. Make sure all work is present for both students.
When finished turn this in on GitHub and Canvas.

This portion is worth 15 points.
*/

console.log("\n=== WEB_U1B2 Pair Lab: Strings & Numbers (No Functions) ===\n");

// ============================================================
// PART A (3–8 min): Strings — build + inspect
// ============================================================

console.log("\n=== PART A: Strings ===\n");

// TODO A1: Create a variable called firstName (string). Use your first name.
let firstName = "Nery"; // TODO


// TODO A2: Create a variable called lastName (string). Use your last name.
let lastName = "Estudillo"; // TODO

// TODO A3: Create fullName using concatenation (+) with a space between.
let fullName = "Nery + Estudillo ="; // TODO

// TODO A4: Print: Full name: <fullName>
console.log("Nery Estudillo"); // TODO

// TODO A5: Print: Length: <number of characters in fullName>
console.log("Length: 13 Characters"); // TODO

// TODO A6: Print: First char: <first character of fullName>
console.log("N"); // TODO

// TODO A7: Print: Last char: <last character of fullName>
// Hint: last index is fullName.length - 1
console.log("Y"); // TODO

/*
EXPECTED OUTPUT (your name will differ):
Full name: Ada Lovelace
Length: 12
First char: A
Last char: e
*/

// ============================================================
// PART B (8–14 min): Strings — cleaning + searching
// ============================================================

console.log("\n=== PART B: Clean + Search ===\n");

// TODO B1: Set messyUsername to a string with extra spaces AND mixed case.
// Example: "   NiCK Armstrong   "
let messyUsername = "  NeRY Estudillo  "; // TODO

// TODO B2: Create cleanUsername by trimming spaces and lowercasing.
// Hint: messyUsername.trim().toLowerCase()
let cleanUsername = messyUsername.trim().toLowerCase();
// TODO

// TODO B3: Replace spaces inside the username with underscores.
// Hint: .replaceAll(" ", "_")
cleanUsername = cleanUsername.replaceAll(" ", "_");

// TODO B4: Print: Clean username: <cleanUsername>
console.log("cleanUsername"); // TODO

// TODO B5: Print: Includes 'nick': <true/false>
// Hint: cleanUsername.includes("nick")
console.log("cleanUsername.includes('nick'"); // TODO

// TODO B6: Create a variable domain set to "school.edu"
let domain = "school.edu"; // TODO

// TODO B7: Create email = "<cleanUsername>@<domain>" using a template literal
let email = `${cleanUsername}@${domain}`; // TODO

// TODO B8: Print: Email: <email>
console.log("Email:  "); // TODO

/*
EXPECTED OUTPUT (if messyUsername was "   NiCK Armstrong   "):
Clean username: nick_armstrong
Includes 'nick': true
Email: nick_armstrong@school.edu
*/

// ============================================================
// PART C (14–20 min): Numbers — math, rounding, modulo
// ============================================================

console.log("\n=== PART C: Numbers ===\n");

// TODO C1: Create price (number) and quantity (number)
let price = 3.99;    // TODO
let quantity = 17; // TODO

// TODO C2: Compute cost = price * quantity
let cost = 3.99 * 17; // TODO

// TODO C3: Print: Cost raw: <cost>
console.log("Cost raw: "); // TODO

// TODO C4: Print: Cost rounded: <cost to 2 decimals>
// Hint: cost.toFixed(2)
console.log(cost.toFixed(2)); // TODO

// TODO C5: Compute quantityIsEven (boolean) using modulo (%)
// Hint: (quantity % 2) === 0
let quantityIsEven = (quantity % 2) === 0; // TODO

// TODO C6: Print: Quantity is even: <true/false>
console.log(""); // TODO

// TODO C7: Create rand1to10 = random integer 1..10 inclusive
// Hint: Math.floor(Math.random() * 10) + 1
let rand1to10 = Math.floor(Math.random() * 10) + 1;

// TODO C8: Print: Random 1-10: <rand1to10>
console.log(Math.random(1,2,3,4,5,6,7,8,9,10)); // TODO

/*
EXPECTED OUTPUT (random will differ):
Cost raw: 11
Cost rounded: 11.00
Quantity is even: true
Random 1-10: <some number 1..10>
*/

// ===================== SWITCH ROLES @ 20 MIN =====================

// ============================================================
// PART D (20–30 min): Conversions + NaN
// ============================================================

console.log("\n=== PART D: Conversions + NaN ===\n");

// TODO D1: Create three “input” strings:
let inputA = "14"; // TODO example: "12"
let inputB = "1.3"; // TODO example: "3.5"
let inputC = "Boofy"; // TODO example: "nope"

// TODO D2: Convert inputA and inputB into numbers using Number()
let numA = Number(14); // TODO
let numB = Number(1.3); // TODO

// TODO D3: Print: A + B = <sum>
console.log(numA + numB); // TODO

// TODO D4: Convert inputC into a number (it might become NaN)
let numC = Number("Boofy"); // TODO

// TODO D5: Print: C as number: <numC>
console.log(numC); // TODO

// TODO D6: Create cIsNaN using Number.isNaN(numC)
let cIsNaN = false; // TODO

// TODO D7: Print: C is NaN: <true/false>
console.log("C is NaN - True"); // TODO

// TODO D8: Create safeC
// If cIsNaN is true, safeC should be 0. Otherwise safeC should be numC.
// Hint: use the ternary operator: condition ? valueIfTrue : valueIfFalse
let safeC = ("valueIfFalse: numC"); // TODO

// TODO D9: Print: safeC: <safeC>
console.log("safeC: "); // TODO

/*
EXPECTED OUTPUT (if inputA="12", inputB="3.5", inputC="nope"):
A + B = 15.5
C as number: NaN
C is NaN: true
safeC: 0
*/

// ============================================================
// PART E (30–37 min): Mini Receipt (no functions, just steps)
// ============================================================

console.log("\n=== PART E: Mini Receipt ===\n");

// TODO E1: Create item1Name (string) and item1Price (number)
let item1Name = "Boofy Plush"; // TODO
let item1Price = 14.99; // TODO

// TODO E2: Create item2Name (string) and item2Price (number)
let item2Name = "A Whole Mall"; // TODO
let item2Price = 19.99; // TODO

// TODO E3: Create taxRate (number). Example: 0.07
let taxRate = 0.07; // TODO

// TODO E4: Compute subtotal (add the two prices)
let subtotal = 24.99; // TODO

// TODO E5: Compute taxAmount = subtotal * taxRate
let taxAmount = subtotal * taxRate; // TODO

// TODO E6: Compute total = subtotal + taxAmount
let total = subtotal + taxAmount; // TODO

// TODO E7: Print the receipt exactly in this format:
//
console.log("Total: " +
    "Receipt\n" +
    " Item: Boofy Plush  | Price: $14.99\n" +
    " Item: A Whole Mall | Price: $19.99\n" +
    " Subtotal: $24.99\n" +
    " Tax:      $0.25\n" +
    " Total:    $25.75");
// Tips:
// - Use toFixed(2) on numbers for 2 decimals (money)
// - Use template literals: `text ${variable} more text`
//
// TODO E7a: Print "Receipt"
console.log("Receipt"); // TODO

// TODO E7b: Print item 1 line (use item1Name and item1Price.toFixed(2))
console.log("item1Name", "item1Price.toFixed(2))"); // TODO

// TODO E7c: Print item 2 line
console.log("item2Name", "item2Price.toFixed(2))"); // TODO

// TODO E7d: Print subtotal line
console.log("subtotal"); // TODO

// TODO E7e: Print tax line
console.log("taxAmount"); // TODO

// TODO E7f: Print total line
console.log("subtotal"); // TODO

// ============================================================
// 37–40 min: CLEAN UP + REFLECTION (comments)
// ============================================================
//
// TODO REFLECTION 1: One string method you used today: Math.random!
// TODO REFLECTION 2: One number concept you used today (%, rounding, conversion, etc.): Number()_________________________
//
// TODO SUBMISSION: Add both names at the top, push to GitHub, submit on Canvas.