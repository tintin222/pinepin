import { Request, Response } from 'express';
import Order from '../models/Order';

export const createPayment = async (req: Request, res: Response) => {
  try {
    const { orderId, cryptoCurrency, amount } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found',
      });
    }

    // Generate QR code data (placeholder)
    const qrCode = `data:image/svg+xml;base64,${Buffer.from(
      `<svg>QR Code for ${order.paymentAddress}</svg>`
    ).toString('base64')}`;

    res.json({
      success: true,
      data: {
        address: order.paymentAddress,
        amount: order.paymentAmount,
        currency: order.paymentMethod,
        qrCode,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      },
    });
  } catch (error: any) {
    console.error('Create payment error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

export const verifyPayment = async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found',
      });
    }

    // Check payment status (placeholder - integrate with payment gateway)
    const verified = await checkPaymentStatus(order.paymentAddress, order.paymentAmount);

    if (verified) {
      order.status = 'completed';
      // Generate pins (placeholder)
      order.pins = order.items.map((item) => ({
        productId: item.product,
        code: generatePinCode(),
        instructions: 'Redeem this code on the provider website',
      }));
      await order.save();
    }

    res.json({
      success: true,
      data: {
        verified,
      },
    });
  } catch (error: any) {
    console.error('Verify payment error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

// Helper functions (placeholders)
async function checkPaymentStatus(address: string, amount: number): Promise<boolean> {
  // This should integrate with blockchain explorer or payment gateway API
  // For demo purposes, return false (payment not confirmed)
  return false;
}

function generatePinCode(): string {
  // Generate a random pin code
  return Math.random().toString(36).substring(2, 18).toUpperCase();
}
