import { Router } from 'express';
import { createOrder, getOrder, getUserOrders } from '../controllers/orderController';
import { authMiddleware, optionalAuth } from '../middleware/auth';

const router = Router();

router.post('/', optionalAuth, createOrder);
router.get('/user', authMiddleware, getUserOrders);
router.get('/:id', optionalAuth, getOrder);

export default router;
