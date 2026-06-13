import sequelize from '../config/database.js';
import User from './User.js';
import Category from './Category.js';
import Product from './Product.js';
import Cart from './Cart.js';
import CartItem from './CartItem.js';
import Order from './Order.js';
import OrderItem from './OrderItem.js';
import Wishlist from './Wishlist.js';
import Card from './Card.js';
import Swiper from './Swiper.js';
import News from './News.js';
import Like from './Like.js';

// Existing associations (keeping them as requested by user to not delete them, just add new ones)
Category.hasMany(Product, { foreignKey: 'categoryId' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

User.hasOne(Cart, { foreignKey: 'userId' });
Cart.belongsTo(User, { foreignKey: 'userId' });

Cart.hasMany(CartItem, { foreignKey: 'cartId' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId' });

Product.hasMany(CartItem, { foreignKey: 'productId' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

User.hasMany(Wishlist, { foreignKey: 'userId' });
Wishlist.belongsTo(User, { foreignKey: 'userId' });

Product.hasMany(Wishlist, { foreignKey: 'productId' });
Wishlist.belongsTo(Product, { foreignKey: 'productId' });

// New associations for new models
Category.hasMany(Card, { foreignKey: 'categoryId' });
Card.belongsTo(Category, { foreignKey: 'categoryId' });

// Schema shows Cart directly linking User and Card (acts as a join table, CartItem logic basically)
// In our schema, Cart already exists. We can just add Card relationships to it.
Card.hasMany(CartItem, { foreignKey: 'cardId' });
CartItem.belongsTo(Card, { foreignKey: 'cardId' });

// Like associations
User.hasMany(Like, { foreignKey: 'userId' });
Like.belongsTo(User, { foreignKey: 'userId' });

Card.hasMany(Like, { foreignKey: 'productId' });
Like.belongsTo(Card, { foreignKey: 'productId' });

export {
  sequelize,
  User,
  Category,
  Product,
  Cart,
  CartItem,
  Order,
  OrderItem,
  Wishlist,
  Card,
  Swiper,
  News,
  Like
};
