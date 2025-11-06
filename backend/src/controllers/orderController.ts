import { Request, Response } from 'express';
import Order from '../models/Order';
import { AuthRequest } from '../middleware/auth';

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { items, total, paymentMethod, email } = req.body;

    // Validation
    if (!items || !total || !paymentMethod || !email) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    // Generate payment address (placeholder - integrate with actual payment gateway)
    const paymentAddress = generatePaymentAddress(paymentMethod);
    const paymentAmount = calculateCryptoAmount(total, paymentMethod);

    // Create order
    const order = await Order.create({
      userId: req.user?.id,
      items,
      total,
      paymentMethod,
      paymentAddress,
      paymentAmount,
      status: 'awaiting_payment',
      email,
    });

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error: any) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

export const getOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id).populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found',
      });
    }

    // Check if user has access to this order
    if (req.user && order.userId?.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error: any) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

export const getUserOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: orders,
    });
  } catch (error: any) {
    console.error('Get user orders error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

// Helper functions (placeholders - implement with actual payment gateway)
function generatePaymentAddress(currency: string): string {
  // This should integrate with a real payment gateway
  const addresses: any = {
    BTC: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    ETH: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    USDT: 'TN3W4H6rK2ce4vX9YnFQHwKENnHjoxb3m9',
    USDC: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    LTC: 'LhK2kQwiaAvhjWY799cZvMyYwnQAcxkarS',
    BCH: 'qr2u5zq7kx2h3xf2yqwqh3x8k8xfmx5x7q',
  };
  return addresses[currency] || addresses.BTC;
}

function calculateCryptoAmount(usdAmount: number, currency: string): number {
  // This should integrate with a real crypto price API
  const rates: any = {
    BTC: 0.000025,
    ETH: 0.0004,
    USDT: 1.0,
    USDC: 1.0,
    LTC: 0.015,
    BCH: 0.005,
  };
  return usdAmount * (rates[currency] || rates.BTC);
}
