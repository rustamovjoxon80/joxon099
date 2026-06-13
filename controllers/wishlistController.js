import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';

export const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findAll({
      where: { userId: req.user.id },
      include: [Product]
    });
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const existingItem = await Wishlist.findOne({
      where: { userId: req.user.id, productId }
    });

    if (existingItem) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    await Wishlist.create({
      userId: req.user.id,
      productId
    });

    const wishlist = await Wishlist.findAll({
      where: { userId: req.user.id },
      include: [Product]
    });

    res.status(201).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const item = await Wishlist.findOne({
      where: { userId: req.user.id, productId }
    });

    if (item) {
      await item.destroy();

      const wishlist = await Wishlist.findAll({
        where: { userId: req.user.id },
        include: [Product]
      });

      res.json(wishlist);
    } else {
      res.status(404).json({ message: 'Item not found in wishlist' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
