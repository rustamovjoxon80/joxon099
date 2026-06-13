import express from 'express';
import { 
  addOrderItems, 
  getMyOrders, 
  getAllOrders, 
  getOrderById, 
  updateOrderStatus, 
  deleteOrder 
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Buyurtmalarni boshqarish (CRUD)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     OrderItem:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         orderId:
 *           type: integer
 *           example: 1
 *         productId:
 *           type: integer
 *           example: 5
 *         quantity:
 *           type: integer
 *           example: 2
 *         price:
 *           type: number
 *           format: float
 *           example: 299.99
 *         Product:
 *           $ref: '#/components/schemas/Product'
 *     Order:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         userId:
 *           type: integer
 *           example: 3
 *         totalAmount:
 *           type: number
 *           format: float
 *           example: 599.98
 *         status:
 *           type: string
 *           enum: [pending, completed, cancelled]
 *           example: "pending"
 *         OrderItems:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/OrderItem'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     OrderStatusUpdateInput:
 *       type: object
 *       required:
 *         - status
 *       properties:
 *         status:
 *           type: string
 *           enum: [pending, completed, cancelled]
 *           example: "completed"
 */

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Foydalanuvchining o'z buyurtmalarini olish
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Buyurtmalar ro'yxati muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Not authorized, token failed"
 *       500:
 *         description: Server xatosi
 *   post:
 *     summary: Savatchadan yangi buyurtma yaratish
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     description: >
 *       Bu endpoint foydalanuvchining joriy savatchasidagi mahsulotlardan
 *       avtomatik ravishda buyurtma yaratadi va savatchani tozalaydi.
 *       Request body talab qilinmaydi.
 *     responses:
 *       201:
 *         description: Buyurtma muvaffaqiyatli yaratildi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       400:
 *         description: Savatcha bo'sh
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No items in cart"
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       500:
 *         description: Server xatosi
 */
router.route('/')
  .post(protect, addOrderItems)
  .get(protect, getMyOrders);

/**
 * @swagger
 * /api/orders/all:
 *   get:
 *     summary: Barcha buyurtmalarni olish (faqat Admin)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Barcha buyurtmalar ro'yxati muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Not authorized, token failed"
 *       403:
 *         description: Faqat adminlar uchun
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Not authorized as an admin"
 *       500:
 *         description: Server xatosi
 */
router.route('/all')
  .get(protect, admin, getAllOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: ID bo'yicha buyurtmani olish
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Buyurtma ID si
 *         example: 1
 *     responses:
 *       200:
 *         description: Buyurtma ma'lumotlari muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       404:
 *         description: Buyurtma topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Order not found"
 *       500:
 *         description: Server xatosi
 *   put:
 *     summary: Buyurtma holatini yangilash (faqat Admin)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Buyurtma ID si
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderStatusUpdateInput'
 *     responses:
 *       200:
 *         description: Buyurtma holati muvaffaqiyatli yangilandi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 *       404:
 *         description: Buyurtma topilmadi
 *       500:
 *         description: Server xatosi
 *   delete:
 *     summary: Buyurtmani o'chirish (faqat Admin)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Buyurtma ID si
 *         example: 1
 *     responses:
 *       200:
 *         description: Buyurtma muvaffaqiyatli o'chirildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Order removed"
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 *       404:
 *         description: Buyurtma topilmadi
 *       500:
 *         description: Server xatosi
 */
router.route('/:id')
  .get(protect, getOrderById)
  .put(protect, admin, updateOrderStatus)
  .delete(protect, admin, deleteOrder);

export default router;
