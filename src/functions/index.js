const functions = require("firebase-functions");
const Razorpay = require("razorpay");
const crypto = require("crypto"); // ✅ only backend
const admin = require("firebase-admin");

// Initialize Firestore
if (!admin.apps.length) {
  admin.initializeApp();
}
const db = admin.firestore();

// ⚡ Replace with your Razorpay Test/Live keys
const razorpay = new Razorpay({
  key_id: "rzp_test_RI9gZESaLL6kwt", // Razorpay Key ID
  key_secret: "sdkMi5cDKz5ljifwey1xWNk9",     // Razorpay Secret Key (never expose to frontend)
});

// ✅ Create Razorpay Order
exports.createOrder = functions.https.onCall(async (data, context) => {
  try {
    const options = {
      amount: data.amount, // in paise (₹1 = 100)
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    return order; // send order object to frontend
  } catch (error) {
    console.error("Error creating order:", error);
    throw new functions.https.HttpsError("internal", "Unable to create order");
  }
});

// ✅ Verify Payment Signature
exports.verifyPayment = functions.https.onCall(async (data, context) => {
  try {
    const { orderId, paymentId, signature, userId, cartItems, total } = data;

    // Generate expected signature
    const body = orderId + "|" + paymentId;
    const expectedSignature = crypto
      .createHmac("sha256", "sdkMi5cDKz5ljifwey1xWNk9") 
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === signature) {
      // Save successful order in Firestore
      await db.collection("orders").add({
        userId,
        items: cartItems,
        total,
        paymentId,
        orderId,
        status: "paid",
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return { status: "success", message: "Payment verified & order saved" };
    } else {
      throw new functions.https.HttpsError("invalid-argument", "Invalid signature");
    }
  } catch (error) {
    console.error("Payment verification failed:", error);
    throw new functions.https.HttpsError("internal", "Payment verification failed");
  }
});




// Email sending function can be added here in the future
