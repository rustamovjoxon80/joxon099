import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Like = sequelize.define('Like', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  productId: { // Even though it targets Card, the schema specifically names this field productId
    type: DataTypes.INTEGER,
    allowNull: false,
  }
});

export default Like;
