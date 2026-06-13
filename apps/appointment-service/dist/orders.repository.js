"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersRepository = void 0;
const common_1 = require("@nestjs/common");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const node_sqlite_1 = require("node:sqlite");
let OrdersRepository = class OrdersRepository {
    constructor() {
        const dataDir = (0, node_path_1.join)(process.cwd(), 'data');
        (0, node_fs_1.mkdirSync)(dataDir, { recursive: true });
        this.db = new node_sqlite_1.DatabaseSync((0, node_path_1.join)(dataDir, 'orders.sqlite'));
        this.db.exec(`
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        delivery_city TEXT NOT NULL,
        delivery_address TEXT NOT NULL,
        delivery_method TEXT NOT NULL,
        payment_method TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        discount INTEGER NOT NULL,
        total INTEGER NOT NULL,
        status TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT NOT NULL,
        item_id TEXT NOT NULL,
        kind TEXT NOT NULL,
        title TEXT NOT NULL,
        price INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        category TEXT,
        note TEXT,
        icon TEXT,
        image TEXT,
        FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
      CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
    `);
    }
    createOrder(body) {
        const items = this.normalizeItems(body.items);
        if (!items.length) {
            throw new common_1.BadRequestException({ message: 'Order must contain at least one item' });
        }
        const customer = body.customer || {};
        const delivery = body.delivery || {};
        const totals = this.normalizeTotals(body.totals, items);
        const orderId = `order_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        const createdAt = new Date().toISOString();
        const userId = this.normalizeText(body.userId);
        const payment = this.normalizeText(body.payment) || 'card';
        const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
        const insertOrder = this.db.prepare(`
      INSERT INTO orders (
        id,
        user_id,
        customer_name,
        customer_email,
        customer_phone,
        delivery_city,
        delivery_address,
        delivery_method,
        payment_method,
        subtotal,
        discount,
        total,
        status,
        created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        const insertItem = this.db.prepare(`
      INSERT INTO order_items (
        order_id,
        item_id,
        kind,
        title,
        price,
        quantity,
        category,
        note,
        icon,
        image
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        this.db.exec('BEGIN');
        try {
            insertOrder.run(orderId, userId, this.normalizeText(customer.name), this.normalizeText(customer.email), this.normalizeText(customer.phone), this.normalizeText(delivery.city), this.normalizeText(delivery.address), this.normalizeText(delivery.method), payment, totals.subtotal, totals.discount, totals.total, 'created', createdAt);
            for (const item of items) {
                insertItem.run(orderId, item.id, item.kind, item.title, item.price, item.quantity, this.normalizeText(item.category), this.normalizeText(item.note), this.normalizeText(item.icon), this.normalizeText(item.image));
            }
            this.db.exec('COMMIT');
        }
        catch (error) {
            this.db.exec('ROLLBACK');
            throw error;
        }
        return {
            customer,
            id: orderId,
            itemsCount,
            status: 'created',
            total: totals.total,
        };
    }
    listOrdersByUser(userId) {
        const normalizedUserId = this.normalizeText(userId);
        if (!normalizedUserId) {
            return { items: [] };
        }
        const orderRows = this.db
            .prepare(`
        SELECT
          id,
          customer_name,
          customer_email,
          customer_phone,
          delivery_city,
          delivery_address,
          delivery_method,
          payment_method,
          subtotal,
          discount,
          total,
          status,
          created_at
        FROM orders
        WHERE user_id = ?
        ORDER BY created_at DESC
      `)
            .all(normalizedUserId);
        const selectItems = this.db.prepare(`
      SELECT
        item_id,
        kind,
        title,
        price,
        quantity,
        category,
        note,
        icon,
        image
      FROM order_items
      WHERE order_id = ?
      ORDER BY id ASC
    `);
        return {
            items: orderRows.map((order) => {
                const items = selectItems.all(order.id).map((item) => ({
                    category: item.category || undefined,
                    icon: item.icon || undefined,
                    id: item.item_id,
                    image: item.image || undefined,
                    kind: item.kind,
                    note: item.note || undefined,
                    price: item.price,
                    quantity: item.quantity,
                    title: item.title,
                }));
                return {
                    createdAt: order.created_at,
                    customer: {
                        email: order.customer_email || undefined,
                        name: order.customer_name || undefined,
                        phone: order.customer_phone || undefined,
                    },
                    delivery: {
                        address: order.delivery_address || undefined,
                        city: order.delivery_city || undefined,
                        method: order.delivery_method || undefined,
                    },
                    id: order.id,
                    items,
                    itemsCount: items.reduce((sum, item) => sum + item.quantity, 0),
                    payment: order.payment_method,
                    status: order.status,
                    totals: {
                        discount: order.discount,
                        subtotal: order.subtotal,
                        total: order.total,
                    },
                };
            }),
        };
    }
    normalizeItems(items) {
        if (!Array.isArray(items)) {
            return [];
        }
        return items
            .map((item) => ({
            ...item,
            id: this.normalizeText(item?.id),
            price: this.normalizeNumber(item?.price),
            quantity: this.normalizeNumber(item?.quantity),
            title: this.normalizeText(item?.title),
        }))
            .filter((item) => item.id && item.title && item.price >= 0 && item.quantity > 0);
    }
    normalizeNumber(value) {
        const normalized = Number(value);
        return Number.isFinite(normalized) ? Math.round(normalized) : 0;
    }
    normalizeText(value) {
        return typeof value === 'string' ? value.trim() : '';
    }
    normalizeTotals(totals, items) {
        const fallbackSubtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const subtotal = this.normalizeNumber(totals?.subtotal ?? fallbackSubtotal);
        const discount = this.normalizeNumber(totals?.discount ?? Math.round(subtotal * 0.035));
        const fallbackTotal = Math.max(subtotal - discount, 0);
        const total = this.normalizeNumber(totals?.total ?? fallbackTotal);
        return {
            discount,
            subtotal,
            total,
        };
    }
};
exports.OrdersRepository = OrdersRepository;
exports.OrdersRepository = OrdersRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], OrdersRepository);
