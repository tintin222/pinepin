import { Request, Response } from 'express';
import Product from '../models/Product';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    const filter: any = { inStock: true };
    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: products,
    });
  } catch (error: any) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error: any) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

export const getFeaturedProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.find({
      featured: true,
      inStock: true,
    })
      .limit(8)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: products,
    });
  } catch (error: any) {
    console.error('Get featured products error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

export const searchProducts = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Search query is required',
      });
    }

    const products = await Product.find({
      $text: { $search: q },
      inStock: true,
    }).sort({ score: { $meta: 'textScore' } });

    res.json({
      success: true,
      data: products,
    });
  } catch (error: any) {
    console.error('Search products error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};
