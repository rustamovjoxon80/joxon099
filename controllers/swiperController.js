import Swiper from '../models/Swiper.js';

export const getSwipers = async (req, res) => {
  try {
    const swipers = await Swiper.findAll();
    res.json(swipers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSwiperById = async (req, res) => {
  try {
    const swiper = await Swiper.findByPk(req.params.id);
    if (swiper) {
      res.json(swiper);
    } else {
      res.status(404).json({ message: 'Swiper not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createSwiper = async (req, res) => {
  try {
    const swiper = await Swiper.create(req.body);
    res.status(201).json(swiper);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSwiper = async (req, res) => {
  try {
    const swiper = await Swiper.findByPk(req.params.id);
    if (swiper) {
      const updatedSwiper = await swiper.update(req.body);
      res.json(updatedSwiper);
    } else {
      res.status(404).json({ message: 'Swiper not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSwiper = async (req, res) => {
  try {
    const swiper = await Swiper.findByPk(req.params.id);
    if (swiper) {
      await swiper.destroy();
      res.json({ message: 'Swiper removed' });
    } else {
      res.status(404).json({ message: 'Swiper not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
