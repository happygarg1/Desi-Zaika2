import express from "express";
import Stripe from "stripe";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

// Direct Stripe checkout — no DB or restaurant checks
router.post("/checkout", async (req, res) => {
  try {
    // Example: you can pass items from frontend in req.body
    const { line_items } = req.body;

    if (!line_items || line_items.length === 0) {
      return res.status(400).json({ success: false, message: "No items provided" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items, // frontend sends format required by Stripe
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    res.json({ success: true, url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ success: false, message: "Failed to create checkout session" });
  }
});

export default router;
