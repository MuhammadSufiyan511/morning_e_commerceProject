import express from "express";
const router = express.Router();

import Stripe from "stripe";
const stripe = new Stripe("sk_test_51S6VEdRVxhubmCW3uOxpI9PJAjNUB36X49C0XG8ijUa5kbH2L9GLFVyZF9CUY8TrZhYW323lHZDs4LXonq9XmVLr00w4zcpvzw"); // server secret key

router.post("/create-session", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: req.body.line_items,
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create session" });
  }
});

export default router