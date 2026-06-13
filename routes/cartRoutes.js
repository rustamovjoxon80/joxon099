import express from 'express';
import { getCart, addToCart, removeFromCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Foydalanuvchi savatchasini boshqarish (CRUD)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CartItem:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         cartId:
 *           type: integer
 *           example: 1
 *         productId:
 *           type: integer
 *           example: 5
 *         quantity:
 *           type: integer
 *           example: 2
 *         Product:
 *           $ref: '#/components/schemas/Product'
 *     Cart:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         userId:
 *           type: integer
 *           example: 3
 *         CartItems:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CartItem'
 *     AddToCartInput:
 *       type: object
 *       required:
 *         - productId
 *         - quantity
 *       properties:
 *         productId:
 *           type: integer
 *           example: 5
 *         quantity:
 *           type: integer
 *           example: 2
 */

/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Foydalanuvchining savatchasini olish
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Savatcha ma'lumotlari muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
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
 *       404:
 *         description: Savatcha topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Cart not found"
 *       500:
 *         description: Server xatosi
 *   post:
 *     summary: Savatchaga mahsulot qo'shish
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddToCartInput'
 *     responses:
 *       201:
 *         description: Mahsulot savatchaga muvaffaqiyatli qo'shildi (yangilangan savatcha)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       500:
 *         description: Server xatosi
 */
router.route('/')
  .get(protect, getCart)
  .post(protect, addToCart);

/**
 * @swagger
 * /api/cart/{itemId}:
 *   delete:
 *     summary: Savatchadan mahsulotni o'chirish
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: itemId
 *         required: true
 *         schema:
 *           type: integer
 *         description: CartItem ID si (mahsulot ID si emas!)
 *         example: 1
 *     responses:
 *       200:
 *         description: Mahsulot savatchadan muvaffaqiyatli o'chirildi (yangilangan savatcha)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cart'
 *       401:
 *         description: Avtorizatsiya talab qilinadi yoki ruxsat yo'q
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Not authorized"
 *       404:
 *         description: Mahsulot savatchada topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Item not found"
 *       500:
 *         description: Server xatosi
 */
router.route('/:itemId')
  .delete(protect, removeFromCart);

export default router;
