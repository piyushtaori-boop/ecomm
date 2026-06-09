const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// @route POST /api/payment/create-intent
router.post('/create-intent', protect, async (req, res, next) => {
  try {
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    const { amount } = req.body;
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // cents
      currency: 'usd',
      metadata: { userId: req.user._id.toString() },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) { next(err); }
});

module.exports = router;
