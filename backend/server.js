const express = require('express');
const { nanoid } = require('nanoid');
const app = express();
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const port = 3000;
const cors = require("cors");

app.use(cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

let products = [
    {id: nanoid(6), name: 'DiceTray', tag: 'optional', cost: 999, count: 10, description: 'DiceTray...'},
    {id: nanoid(6), name: 'DM Shirma', tag: 'forDM', cost: 1499, count: 4, description: 'DM Shirma...'},
    {id: nanoid(6), name: 'Dice D20', tag: 'forAll', cost: 199, count: 35, description: 'Dice D20...'},
    {id: nanoid(6), name: 'Dice D6', tag: 'forAll', cost: 199, count: 20, description: 'Dice D6...'},
    {id: nanoid(6), name: 'Dice D4', tag: 'forAll', cost: 199, count: 20, description: 'Dice D4...'},
    {id: nanoid(6), name: 'Dice Complect', tag: 'forAll', cost: 999, count: 7, description: 'Dice Complect...'},
    {id: nanoid(6), name: 'Charnik', tag: 'forPlayer', cost: 99, count: 50, description: 'Charnik...'},
    {id: nanoid(6), name: 'Goblin Figure', tag: 'forDM', cost: 199, count: 15, description: 'Goblin Figure...'},
    {id: nanoid(6), name: 'Dark Forest Map', tag: 'forDM', cost: 299, count: 10, description: 'Dark Forest Map...'},
    {id: nanoid(6), name: 'Pen', tag: 'forAll', cost: 99, count: 80, description: 'Pen...'},
];

// Middleware для парсинга JSON
app.use(express.json());

// Middleware для логирования запросов
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
        if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
            console.log('Body:', req.body);
        }
    });
    next();
});

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API управления продуктами',
            version: '1.0.0',
            description: 'API для управления товарами в магазине настольных игр',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
                description: 'Локальный сервер',
            },
        ],
    },
    apis: ['./server.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - tag
 *         - cost
 *         - count
 *         - description
 *       properties:
 *         id:
 *           type: string
 *           description: Автоматически сгенерированный уникальный ID товара
 *           example: "abc123"
 *         name:
 *           type: string
 *           description: Название товара
 *           example: "Dice D20"
 *         tag:
 *           type: string
 *           description: Категория товара (optional, forDM, forAll, forPlayer)
 *           example: "forAll"
 *         cost:
 *           type: number
 *           description: Цена товара в рублях
 *           example: 199
 *         count:
 *           type: integer
 *           description: Количество товара на складе
 *           example: 35
 *         description:
 *           type: string
 *           description: Описание товара
 *           example: "20-гранный кубик для настольных игр"
 *     Error:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           description: Сообщение об ошибке
 */

// Функция-помощник для получения товара из списка
function findProductOr404(id, res) {
    const product = products.find(u => u.id === id);
    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return null;
    }
    return product;
}

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создает новый товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - tag
 *               - cost
 *               - count
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 description: Название товара
 *                 example: "Magic Dice"
 *               tag:
 *                 type: string
 *                 description: Категория товара
 *                 example: "forAll"
 *               cost:
 *                 type: number
 *                 description: Цена товара
 *                 example: 299
 *               count:
 *                 type: integer
 *                 description: Количество на складе
 *                 example: 50
 *               description:
 *                 type: string
 *                 description: Описание товара
 *                 example: "Волшебные кубики с блестками"
 *     responses:
 *       201:
 *         description: Товар успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Ошибка в теле запроса (не хватает обязательных полей)
 */
app.post("/api/products", (req, res) => {
    const { name, tag, cost, count, description } = req.body;
    
    if (!name || !tag || cost === undefined || count === undefined || !description) {
        return res.status(400).json({ error: "Missing required fields: name, tag, cost, count, description" });
    }
    
    const newProduct = {
        id: nanoid(6),
        name: name.trim(),
        tag: tag.trim(),
        cost: Number(cost),
        count: Number(count),
        description: description.trim(),
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Возвращает список всех товаров
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Список всех товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
app.get("/api/products", (req, res) => {
    res.json(products);
});

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получает товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара (6 символов)
 *         example: "abc123"
 *     responses:
 *       200:
 *         description: Данные товара
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
app.get("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;
    res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Частично обновляет данные товара
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *         example: "abc123"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Новое название товара
 *                 example: "Super Dice"
 *               tag:
 *                 type: string
 *                 description: Новая категория товара
 *                 example: "forPlayer"
 *               cost:
 *                 type: number
 *                 description: Новая цена товара
 *                 example: 399
 *               count:
 *                 type: integer
 *                 description: Новое количество на складе
 *                 example: 45
 *               description:
 *                 type: string
 *                 description: Новое описание товара
 *                 example: "Улучшенные кубики с золотыми цифрами"
 *     responses:
 *       200:
 *         description: Обновленный товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Нет данных для обновления
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Товар не найден
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
app.patch("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;
    
    if (req.body?.name === undefined && req.body?.tag === undefined && 
        req.body?.cost === undefined && req.body?.count === undefined && 
        req.body?.description === undefined) {
        return res.status(400).json({
            error: "Nothing to update",
        });
    }
    
    const { name, tag, cost, count, description } = req.body;
    if (name !== undefined) product.name = name.trim();
    if (tag !== undefined) product.tag = tag.trim();
    if (cost !== undefined) product.cost = Number(cost);
    if (count !== undefined) product.count = Number(count);
    if (description !== undefined) product.description = description.trim();
    
    res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удаляет товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *         example: "abc123"
 *     responses:
 *       204:
 *         description: Товар успешно удален (нет тела ответа)
 *       404:
 *         description: Товар не найден
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
app.delete("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const exists = products.some((u) => u.id === id);
    if (!exists) return res.status(404).json({ error: "Product not found" });
    products = products.filter((u) => u.id !== id);
    res.status(204).send();
});

// 404 для всех остальных маршрутов
app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

// Глобальный обработчик ошибок
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
    console.log(`Swagger документация доступна по адресу http://localhost:${port}/api-docs`);
});