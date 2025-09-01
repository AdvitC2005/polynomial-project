const fs = require("fs");

// Helper: convert base string to BigInt
function parseBigInt(str, base) {
  return BigInt(parseInt(str, base));
}

// Polynomial multiplication
function multiplyPoly(poly, root) {
  const result = Array(poly.length + 1).fill(0n);
  for (let i = 0; i < poly.length; i++) {
    result[i] += poly[i];
    result[i + 1] -= poly[i] * root;
  }
  return result;
}

// Main function
function processInput(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf-8"));
  const k = data.k;
  const roots = [];

  for (let i = 1; i <= k; i++) {
    const [base, value] = data[i.toString()];
    roots.push(parseBigInt(value, base));
  }

  let poly = [1n]; // start with "1"
  for (const r of roots) {
    poly = multiplyPoly(poly, r);
  }

  return poly.map(c => c.toString());
}

// Run with: node index.js input1.json
if (process.argv.length < 3) {
  console.error("Usage: node index.js <input.json>");
  process.exit(1);
}

const file = process.argv[2];
const result = processInput(file);
console.log(result.join("\n"));
