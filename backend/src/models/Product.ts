import mongoose, { Document, Schema } from 'mongoose';

export interface ICryptoPrice {
  currency: 'BTC' | 'ETH' | 'USDT' | 'USDC' | 'LTC' | 'BCH';
  amount: number;
  symbol: string;
}

export interface IProduct extends Document {
  name: string;
  description: string;
  category: 'gift-cards' | 'mobile-refills' | 'gaming' | 'entertainment' | 'subscriptions' | 'utilities';
  price: number;
  currency: 'USD';
  cryptoPrices: ICryptoPrice[];
  image: string;
  brand?: string;
  denomination?: number;
  regions: string[];
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['gift-cards', 'mobile-refills', 'gaming', 'entertainment', 'subscriptions', 'utilities'],
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    cryptoPrices: [
      {
        currency: {
          type: String,
          required: true,
          enum: ['BTC', 'ETH', 'USDT', 'USDC', 'LTC', 'BCH'],
        },
        amount: {
          type: Number,
          required: true,
        },
        symbol: {
          type: String,
          required: true,
        },
      },
    ],
    image: {
      type: String,
      required: true,
    },
    brand: String,
    denomination: Number,
    regions: [String],
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
productSchema.index({ category: 1, inStock: 1 });
productSchema.index({ featured: 1, inStock: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

export default mongoose.model<IProduct>('Product', productSchema);
