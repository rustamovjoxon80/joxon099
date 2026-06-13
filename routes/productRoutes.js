import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Mahsulotlarni boshqarish (CRUD)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: "Nike Air Max"
 *         description:
 *           type: string
 *           example: "Qulay sport poyabzal"
 *         price:
 *           type: number
 *           format: float
 *           example: 299.99
 *         image:
 *           type: string
 *           example: "https://example.com/image.jpg"
 *         stock:
 *           type: integer
 *           example: 50
 *         badge:
 *           type: string
 *           example: "NEW"
 *         discount:
 *           type: integer
 *           example: 10
 *         categoryId:
 *           type: integer
 *           example: 2
 *         Category:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *             name:
 *               type: string
 *     ProductInput:
 *       type: object
 *       required:
 *         - title
 *         - price
 *         - stock
 *       properties:
 *         title:
 *           type: string
 *           example: "Nike Air Max"
 *         description:
 *           type: string
 *           example: "Qulay sport poyabzal"
 *         price:
 *           type: number
 *           format: float
 *           example: 299.99
 *         image:
 *           type: string
 *           example: "https://example.com/image.jpg"
 *         stock:
 *           type: integer
 *           example: 50
 *         badge:
 *           type: string
 *           example: "NEW"
 *         discount:
 *           type: integer
 *           example: 10
 *         categoryId:
 *           type: integer
 *           example: 2
 *     ProductUpdateInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           example: "Nike Air Max Pro"
 *         description:
 *           type: string
 *           example: "Yangilangan qulay sport poyabzal"
 *         price:
 *           type: number
 *           format: float
 *           example: 349.99
 *         image:
 *           type: string
 *           example: "https://example.com/image-new.jpg"
 *         stock:
 *           type: integer
 *           example: 100
 *         badge:
 *           type: string
 *           example: "SALE"
 *         discount:
 *           type: integer
 *           example: 15
 *         categoryId:
 *           type: integer
 *           example: 2
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Barcha mahsulotlarni olish
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: integer
 *         description: Kategoriya bo'yicha filtrlash (ixtiyoriy)
 *         example: 1
 *     responses:
 *       200:
 *         description: Mahsulotlar ro'yxati muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       500:
 *         description: Server xatosi
 *   post:
 *     summary: Yangi mahsulot yaratish (faqat Admin)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Mahsulot muvaffaqiyatli yaratildi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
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
router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: ID bo'yicha bitta mahsulot olish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Mahsulot ID si
 *         example: 1
 *     responses:
 *       200:
 *         description: Mahsulot ma'lumotlari
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Mahsulot topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product not found"
 *       500:
 *         description: Server xatosi
 *   put:
 *     summary: Mahsulotni yangilash (faqat Admin)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Mahsulot ID si
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductUpdateInput'
 *     responses:
 *       200:
 *         description: Mahsulot muvaffaqiyatli yangilandi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 *       404:
 *         description: Mahsulot topilmadi
 *       500:
 *         description: Server xatosi
 *   delete:
 *     summary: Mahsulotni o'chirish (faqat Admin)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Mahsulot ID si
 *         example: 1
 *     responses:
 *       200:
 *         description: Mahsulot muvaffaqiyatli o'chirildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Product removed"
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 *       404:
 *         description: Mahsulot topilmadi
 *       500:
 *         description: Server xatosi
 */
router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
