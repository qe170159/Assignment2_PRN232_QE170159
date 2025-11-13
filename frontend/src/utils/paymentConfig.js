// Optional Payment Simulation / Stripe Integration

/**
 * SIMULATED PAYMENT (Current Implementation)
 * - Checkout page shows fake card form
 * - Payment is instant (no real processing)
 * - Order status set to "pending" (can be manually updated to "paid")
 */

/**
 * FOR STRIPE INTEGRATION (Future Enhancement):
 * 
 * 1. Install dependencies:
 *    npm install @stripe/react-stripe-js @stripe/js
 * 
 * 2. Create Stripe Elements component:
 * 
 * import { loadStripe } from "@stripe/stripe-js";
 * import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
 * 
 * const stripePromise = loadStripe("pk_live_your_public_key");
 * 
 * 3. Modify checkout to accept real payment:
 * 
 * const handlePayment = async () => {
 *   const { token } = await stripe.createToken(elements.getElement(CardElement));
 *   
 *   const response = await fetch('/api/payment', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({
 *       token: token.id,
 *       amount: getTotalPrice() * 100,
 *       orderId
 *     })
 *   });
 * 
 *   if (response.ok) {
 *     // Update order status to paid
 *     await orderAPI.updateStatus(orderId, 'paid');
 *   }
 * };
 */

/**
 * FOR PAYOS INTEGRATION (Vietnam Payment Gateway):
 * 
 * 1. Signup at https://payos.vn
 * 2. Get merchant ID and checksum key
 * 3. Install SDK: npm install @payos/payos-sdk
 * 
 * 4. Backend payment endpoint:
 * 
 * const PayOS = require("@payos/payos-sdk").PayOS;
 * 
 * app.post('/api/payment/payos', async (req, res) => {
 *   const payos = new PayOS(PAYOS_CLIENT_ID, PAYOS_API_KEY, PAYOS_CHECKSUM_KEY);
 *   
 *   const payload = {
 *     orderCode: req.body.orderId,
 *     amount: Math.round(req.body.amount * 100), // in cents
 *     description: 'E-commerce order',
 *     buyerEmail: req.user.email,
 *     buyerName: req.user.name,
 *     buyerPhone: req.body.phone,
 *     buyerAddress: req.body.address,
 *     returnUrl: 'https://your-domain.com/payment-success',
 *     cancelUrl: 'https://your-domain.com/payment-cancelled'
 *   };
 *   
 *   const paymentLink = await payos.createPaymentLink(payload);
 *   res.json({ paymentLink: paymentLink.checkoutUrl });
 * });
 * 
 * 5. Handle payment success callback:
 * 
 * app.get('/api/payment/payos-success', async (req, res) => {
 *   const { code, id, status } = req.query;
 *   
 *   if (status === 'PAID') {
 *     await Order.findByIdAndUpdate(req.query.orderId, { status: 'paid' });
 *   }
 *   
 *   res.redirect('https://your-frontend.vercel.app/order-success');
 * });
 */

export const paymentConfig = {
  PAYMENT_METHODS: ['simulated', 'stripe', 'payos'],
  
  // Current: simulated payment
  ACTIVE_METHOD: 'simulated',
  
  // For Stripe
  STRIPE_PUBLIC_KEY: process.env.VITE_STRIPE_PUBLIC_KEY,
  
  // For PayOS
  PAYOS_CLIENT_ID: process.env.VITE_PAYOS_CLIENT_ID
};

/**
 * CURRENT FLOW (Simulated Payment):
 * 1. Add items to cart
 * 2. Click checkout
 * 3. Review order
 * 4. Click "Place Order"
 * 5. Order created with status "pending"
 * 6. Order appears in order history
 * 7. (Optional) Update status to "paid" in order history
 * 
 * TO ENABLE REAL PAYMENTS:
 * 1. Choose Stripe or PayOS
 * 2. Get API keys
 * 3. Update checkout flow
 * 4. Process payment before creating order
 * 5. Set order status to "paid" on success
 */
