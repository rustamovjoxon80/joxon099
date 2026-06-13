import express from 'express';
import { getNews, getNewsById, createNews, updateNews, deleteNews } from '../controllers/newsController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: News
 *   description: Yangiliklar rasmlari
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     News:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         url:
 *           type: string
 *         description:
 *           type: string
 *           nullable: true
 *     NewsInput:
 *       type: object
 *       required:
 *         - url
 *       properties:
 *         url:
 *           type: string
 *         description:
 *           type: string
 *           description: Yangilik uchun qisqacha tavsif (ixtiyoriy)
 */

/**
 * @swagger
 * /api/news:
 *   get:
 *     summary: Barcha yangiliklar rasmlarini olish
 *     tags: [News]
 *     responses:
 *       200:
 *         description: Yangiliklar ro'yxati
 *   post:
 *     summary: Yangi yangilik rasmini qo'shish (faqat Admin)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewsInput'
 *     responses:
 *       201:
 *         description: Yaratildi
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 */
router.route('/')
  .get(getNews)
  .post(protect, admin, createNews);

/**
 * @swagger
 * /api/news/{id}:
 *   get:
 *     summary: ID bo'yicha bitta yangilik rasmini olish
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Yangilik ma'lumotlari
 *       404:
 *         description: Topilmadi
 *   put:
 *     summary: Yangilik rasmini yangilash (faqat Admin)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewsInput'
 *     responses:
 *       200:
 *         description: Yangilandi
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 *       404:
 *         description: Topilmadi
 *   delete:
 *     summary: Yangilik rasmini o'chirish (faqat Admin)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: O'chirildi
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 */
router.route('/:id')
  .get(getNewsById)
  .put(protect, admin, updateNews)
  .delete(protect, admin, deleteNews);

export default router;
