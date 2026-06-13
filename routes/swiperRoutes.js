import express from 'express';
import { getSwipers, getSwiperById, createSwiper, updateSwiper, deleteSwiper } from '../controllers/swiperController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Swiper
 *   description: Bosh sahifadagi Swiper rasmlari
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Swiper:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         url:
 *           type: string
 *     SwiperInput:
 *       type: object
 *       required:
 *         - url
 *       properties:
 *         url:
 *           type: string
 */

/**
 * @swagger
 * /api/swiper:
 *   get:
 *     summary: Barcha swiper rasmlarini olish
 *     tags: [Swiper]
 *     responses:
 *       200:
 *         description: Swiperlar ro'yxati
 *   post:
 *     summary: Yangi swiper rasmini qo'shish (faqat Admin)
 *     tags: [Swiper]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SwiperInput'
 *     responses:
 *       201:
 *         description: Yaratildi
 *       401:
 *         description: Avtorizatsiya talab qilinadi
 *       403:
 *         description: Faqat adminlar uchun
 */
router.route('/')
  .get(getSwipers)
  .post(protect, admin, createSwiper);

/**
 * @swagger
 * /api/swiper/{id}:
 *   get:
 *     summary: ID bo'yicha bitta swiper rasmini olish
 *     tags: [Swiper]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Swiper ma'lumotlari
 *       404:
 *         description: Topilmadi
 *   put:
 *     summary: Swiper rasmini yangilash (faqat Admin)
 *     tags: [Swiper]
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
 *             $ref: '#/components/schemas/SwiperInput'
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
 *     summary: Swiper rasmini o'chirish (faqat Admin)
 *     tags: [Swiper]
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
  .get(getSwiperById)
  .put(protect, admin, updateSwiper)
  .delete(protect, admin, deleteSwiper);

export default router;
