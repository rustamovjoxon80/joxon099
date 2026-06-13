import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'E-Commerce API',
      version: '1.0.0',
      description: 'E-Commerce REST API dokumentatsiyasi.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT token kiriting. Format: **Bearer &lt;token&gt;**',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    tags: [
      { name: 'Auth', description: 'Foydalanuvchi autentifikatsiyasi' },
      { name: 'Products', description: 'Mahsulotlarni boshqarish' },
      { name: 'Categories', description: 'Kategoriyalarni boshqarish' },
      { name: 'Cart', description: 'Savatcha boshqaruvi' },
      { name: 'Wishlist', description: 'Istaklari ro\'yxati boshqaruvi' },
      { name: 'Orders', description: 'Buyurtmalar boshqaruvi' },
      { name: 'Swiper', description: 'Bosh sahifadagi Swiper rasmlari' },
      { name: 'News', description: 'Yangiliklar rasmlari' },
    ],
  },
  apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app) => {
  // Custom Swagger UI options
  const swaggerUiOptions = {
    customCss: `
      .swagger-ui .topbar { background-color: #1a1a2e; }
      .swagger-ui .topbar .download-url-wrapper { display: none; }
      .swagger-ui .info .title { color: #e94560; }
      .swagger-ui .scheme-container { background-color: #16213e; padding: 10px; }
      .swagger-ui section.models { display: none !important; }
      .swagger-ui .filter-container { display: none !important; }
    `,
    customSiteTitle: '🛒 E-Commerce API Docs',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      docExpansion: 'list',
      filter: true,
      showExtensions: true,
      tryItOutEnabled: true,
    },
  };

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, swaggerUiOptions));

  // JSON formatda spec ni ko'rish uchun
  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(specs);
  });

  console.log('📚 Swagger documentation: http://localhost:3000/api-docs');
  console.log('📄 Swagger JSON spec:     http://localhost:3000/api-docs.json');
};
