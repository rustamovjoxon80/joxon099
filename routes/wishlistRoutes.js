import express from 'express';
import { getWishlist, addToWishlist, removeFromWishlist } from '../controllers/wishlistController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Wishlist
 *   description: Foydalanuvchi istaklari ro'yxatini boshqarish (CRUD)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     WishlistItem:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         userId:
 *           type: integer
 *           example: 3
 *         productId:
 *           type: integer
 *           example: 7
 *         Product:
 *           $ref: '#/components/schemas/Product'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     AddToWishlistInput:
 *       type: object
 *       required:
 *         - productId
 *       properties:
 *         productId:
 *           type: integer
 *           example: 7
 */

/**
 * @swagger
 * /api/wishlist:
 *   get:
 *     summary: Foydalanuvchining istaklari ro'yxatini olish
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Istaklari ro'yxati muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/WishlistItem'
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
 *     summary: Istaklari ro'yxatiga mahsulot qo'shish
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddToWishlistInput'
 *     responses:
 *       201:
 *         description: Mahsulot istaklari ro'yxatiga muvaffaqiyatli qo'shildi (yangilangan ro'yxat)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/WishlistItem'
 *       400:
 *         description: Mahsulot allaqachon istaklari ro'yxatida bor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product already in wishlist"
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       500:
 *         description: Server xatosi
 */
router.route('/')
  .get(protect, getWishlist)
  .post(protect, addToWishlist);

/**
 * @swagger
 * /api/wishlist/{productId}:
 *   delete:
 *     summary: Istaklari ro'yxatidan mahsulotni o'chirish
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: O'chiriladigan mahsulot ID si
 *         example: 7
 *     responses:
 *       200:
 *         description: Mahsulot istaklari ro'yxatidan muvaffaqiyatli o'chirildi (yangilangan ro'yxat)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/WishlistItem'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       404:
 *         description: Mahsulot istaklari ro'yxatida topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Item not found in wishlist"
 *       500:
 *         description: Server xatosi
 */
router.route('/:productId')
  .delete(protect, removeFromWishlist);

export default router;
