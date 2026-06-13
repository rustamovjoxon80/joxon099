import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Swiper = sequelize.define('Swiper', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  url: {
    type: DataTypes.TEXT,
    allowNull: false,
  }
});

export default Swiper;
