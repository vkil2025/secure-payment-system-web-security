const express = require("express");
const helmet = require("helmet");
const { validateUUID, validateText } = require("./validation");
const { escapeHtml } = require("./encoding");

const app = express();
app.use(express.json());
app.use(helmet());

// SQL Injection Protected Endpoint
app.get("/api/orders", (req, res) => {
  const orderId = req.query.orderId;

  if (!validateUUID(orderId)) {
    return res.status(400).json({ error: "Invalid orderId format" });
  }

  // Simulated parameterized query
  const sql = "SELECT * FROM orders WHERE order_id = $1 AND user_id = $2";
  console.log("Executing prepared statement:", sql);

  res.json({ message: "Query executed safely using parameterized query" });
});

// XSS Protected Checkout Endpoint
app.post("/api/checkout", (req, res) => {
  const { shippingName, address1, notes } = req.body;

  if (!validateText(shippingName) || !validateText(address1)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const encodedNotes = escapeHtml(notes);

  res.setHeader(
    "Content-Security-Policy",
    "default-src 'none'; script-src 'self'; frame-ancestors 'none'"
  );

  res.send(`
    <h2>Receipt</h2>
    <p>Shipping Name: ${escapeHtml(shippingName)}</p>
    <p>Address: ${escapeHtml(address1)}</p>
    <p>Order Notes: ${encodedNotes}</p>
  `);
});

app.listen(3000, () => {
  console.log("Secure Payment App running on http://localhost:3000");
});
