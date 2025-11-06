import { Router } from 'express';
import { createPayment, verifyPayment } from '../controllers/paymentController';

const router = Router();

router.post('/create', createPayment);
router.get('/verify/:orderId', verifyPayment);

export default router;
