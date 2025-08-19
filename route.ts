// route.ts
import * as functions from "firebase-functions";
import express from "express";
import bodyParser from "body-parser";

// Create Express app
const app = express();

// Parse JSON bodies
app.use(bodyParser.json());

// MT5 EA webhook endpoint
app.post("/update-account", (req, res) => {
  console.log("MT5 Webhook Received:", req.body);

  // You can process the data here, e.g., save to Firestore or log to console
  // Example: res.json({ status: "success" });

  res.json({
    status: "success",
    received: req.body,
    timestamp: Date.now()
  });
});

// Export the function
export const updateAccount = functions.https.onRequest(app);
