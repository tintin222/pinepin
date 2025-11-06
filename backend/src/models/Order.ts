import mongoose, { Document, Schema } from 'mongoose';

export interface IPinCode {
  productId: mongoose.Types.ObjectId;
  code: string;
  expiryDate?: Date;
  instructions?: string;
}

export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  quantity: number;
  price: number;
}

export interface IOrder extends Document {
  userId?: mongoose.Types.ObjectId;
  items: IOrderItem[];
  total: number;
  paymentMethod: 'BTC' | 'ETH' | 'USDT' | 'USDC' | 'LTC' | 'BCH';
  paymentAddress: string;
  paymentAmount: number;
  status: 'pending' | 'awaiting_payment' | 'processing' | 'completed' | 'failed' | 'refunded';
  email: string;
  pins?: IPinCode[];
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ['BTC', 'ETH', 'USDT', 'USDC', 'LTC', 'BCH'],
    },
    paymentAddress: {
      type: String,
      required: true,
    },
    paymentAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'awaiting_payment', 'processing', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    pins: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        code: {
          type: String,
          required: true,
        },
        expiryDate: Date,
        instructions: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ email: 1, createdAt: -1 });
orderSchema.index({ status: 1 });
orderSchema.index({ paymentAddress: 1 });

export default mongoose.model<IOrder>('Order', orderSchema);
