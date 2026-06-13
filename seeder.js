import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { sequelize, User, Category, Product } from './models/index.js';

dotenv.config();

// Connect to default postgres DB to create 'fullstuck' if it doesn't exist
const createDb = async () => {
    try {
        const adminSequelize = new Sequelize('postgres', process.env.DB_USER, process.env.DB_PASSWORD, {
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            dialect: 'postgres',
            logging: false,
        });

        const res = await adminSequelize.query(`SELECT 1 FROM pg_database WHERE datname = '${process.env.DB_NAME}'`);
        if (res[0].length === 0) {
            await adminSequelize.query(`CREATE DATABASE ${process.env.DB_NAME}`);
            console.log(`Database ${process.env.DB_NAME} created successfully`);
        } else {
            console.log(`Database ${process.env.DB_NAME} already exists`);
        }
        await adminSequelize.close();
    } catch (error) {
        console.error('Error checking/creating database:', error.message);
    }
};

const seedProducts = [
    { title: "HAVIT HV-G92 Gamepad", price: 120, stock: 10, image: "card1.png", description: "Gaming gamepad" },
    { title: "AK-900 Wired Keyboard", price: 960, stock: 15, image: "card2.png", description: "Wired mechanical keyboard" },
    { title: "IPS LCD Gaming Monitor", price: 370, stock: 5, image: "card3.png", description: "IPS LCD gaming monitor" },
    { title: "S-Series Comfort Chair", price: 375, stock: 8, image: "card4.png", description: "Comfortable gaming chair" },
    { title: "The north coat", price: 260, stock: 20, image: "card5.png", description: "Warm coat" },
    { title: "Gucci duffle bag", price: 960, stock: 4, image: "card6.png", description: "Luxury bag" },
    { title: "RGB liquid CPU Cooler", price: 160, stock: 12, image: "card7.png", description: "PC cooler" },
    { title: "Small BookSelf", price: 360, stock: 10, image: "card8.png", description: "Book shelf" },
];

const seedData = async () => {
    try {
        await createDb();

        // Now connect to the new DB
        await sequelize.authenticate();
        console.log('Connected to target database.');

        await sequelize.sync({ force: true }); // Warning: This will drop tables!
        console.log('Database synced (tables recreated).');

        // Create categories
        const category1 = await Category.create({ name: 'Gaming', description: 'Gaming accessories' });
        const category2 = await Category.create({ name: 'Clothing', description: 'Apparel and accessories' });
        
        // Add categories to seed products
        seedProducts.forEach((p, index) => {
            if (index < 4 || index === 6) {
                p.categoryId = category1.id;
            } else {
                p.categoryId = category2.id;
            }
        });

        // Insert products
        await Product.bulkCreate(seedProducts);
        console.log('Products seeded successfully!');

        // Insert an admin user
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@gmail.com',
            password: 'admin7002',
            role: 'admin'
        });
        console.log('Admin user seeded. (admin@gmail.com / admin7002)');

        process.exit();
    } catch (error) {
        console.error('Error during seeding:', error);
        process.exit(1);
    }
};

seedData();
