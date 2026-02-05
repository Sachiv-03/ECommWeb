const nodemailer = require('nodemailer');

// Create a transporter using environment variables
// For Gmail, use service: 'gmail'
// For testing, you can use Ethereal (https://ethereal.email)
const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail', // e.g., 'gmail'
    auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASS, // Your email password or App Password
    },
});

/**
 * Sends an order confirmation email
 * @param {string} to - Recipient email
 * @param {Object} order - Order details
 */
const sendOrderConfirmation = async (to, order) => {
    try {
        const subject = `Order Confirmation - #${order._id}`;
        const totalAmount = order.totalPrice.toFixed(2);

        // Simple HTML template for the email
        const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #4F46E5;">Thank you for your order!</h2>
        <p>Hi there,</p>
        <p>We've received your order and it's being processed.</p>
        
        <div style="background-color: #F3F4F6; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Order Summary</h3>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>Total Amount:</strong> ₹${totalAmount}</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr style="text-align: left; border-bottom: 1px solid #ccc;">
              <th style="padding: 10px 0;">Item</th>
              <th style="padding: 10px 0;">Qty</th>
              <th style="padding: 10px 0;">Price</th>
            </tr>
            ${order.products.map(item => `
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px 0;">${item.productId.name}</td>
                <td style="padding: 10px 0;">${item.quantity}</td>
                <td style="padding: 10px 0;">₹${item.price}</td>
              </tr>
            `).join('')}
          </table>
        </div>
        
        <p>We'll notify you once your items are on their way!</p>
        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          © 2024 Shopy. All rights reserved.
        </p>
      </div>
    `;

        const info = await transporter.sendMail({
            from: `"Shopy Store" <${process.env.EMAIL_USER}>`, // sender address
            to: to,
            subject: subject,
            html: html,
        });

        console.log('Message sent: %s', info.messageId);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

module.exports = {
    sendOrderConfirmation,
};
