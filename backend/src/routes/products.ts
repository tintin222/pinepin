import { Router } from 'express';
import {
  getProducts,
  getProduct,
  getFeaturedProducts,
  searchProducts,
} from '../controllers/productController';

const router = Router();

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/search', searchProducts);
router.get('/:id', getProduct);

export default router;
