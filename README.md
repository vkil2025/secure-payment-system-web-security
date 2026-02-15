# Secure Payment System – SQL Injection & XSS Mitigation

Author: Sneha Kilaru

This submission demonstrates:

- SQL Injection prevention using parameterized queries
- Server-side allowlist input validation
- Cross-Site Scripting (XSS) mitigation using contextual output encoding
- Content Security Policy (CSP) implementation

How to Run:

1. Install Node.js
2. Install dependencies:
   npm install express helmet
3. Run the server:
   node app.js
4. Server will run at:
   http://localhost:3000

Endpoints:

GET /api/orders?orderId=<UUID>
POST /api/checkout
