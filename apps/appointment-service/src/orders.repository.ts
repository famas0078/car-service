import { BadRequestException, Injectable } from '@nestjs/common';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export type OrderCustomer = {
  email?: string;
  name?: string;
  phone?: string;
};

export type OrderDelivery = {
  address?: string;
  city?: string;
  method?: string;
};

export type OrderItem = {
  category?: string;
  icon?: string;
  id: string;
  image?: string;
  kind: 'part' | 'service';
  note?: string;
  price: number;
  quantity: number;
  title: string;
};

export type OrderTotals = {
  discount: number;
  subtotal: number;
  total: number;
};

export type OrderDto = {
  customer?: OrderCustomer;
  delivery?: OrderDelivery;
  items?: OrderItem[];
  payment?: string;
  totals?: OrderTotals;
  userId?: string | null;
};

type StoredOrderRow = {
  created_at: string;
  customer_email: string;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_method: string;
  discount: number;
  id: string;
  payment_method: string;
  status: string;
  subtotal: number;
  total: number;
};

type StoredOrderItemRow = {
  category: string | null;
  icon: string | null;
  image: string | null;
  item_id: string;
  kind: 'part' | 'service';
  note: string | null;
  price: number;
  quantity: number;
  title: string;
};

@Injectable()
export class OrdersRepository {
  private readonly db: DatabaseSync;

  constructor() {
    const dataDir = join(process.cwd(), 'data');
    mkdirSync(dataDir, { recursive: true });

    this.db = new DatabaseSync(join(dataDir, 'orders.sqlite'));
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

  createOrder(body: OrderDto) {
    const items = this.normalizeItems(body.items);

    if (!items.length) {
      throw new BadRequestException({ message: 'Order must contain at least one item' });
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
      insertOrder.run(
        orderId,
        userId,
        this.normalizeText(customer.name),
        this.normalizeText(customer.email),
        this.normalizeText(customer.phone),
        this.normalizeText(delivery.city),
        this.normalizeText(delivery.address),
        this.normalizeText(delivery.method),
        payment,
        totals.subtotal,
        totals.discount,
        totals.total,
        'created',
        createdAt,
      );

      for (const item of items) {
        insertItem.run(
          orderId,
          item.id,
          item.kind,
          item.title,
          item.price,
          item.quantity,
          this.normalizeText(item.category),
          this.normalizeText(item.note),
          this.normalizeText(item.icon),
          this.normalizeText(item.image),
        );
      }

      this.db.exec('COMMIT');
    } catch (error) {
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

  listOrdersByUser(userId: string) {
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
      .all(normalizedUserId) as StoredOrderRow[];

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
        const items = (selectItems.all(order.id) as StoredOrderItemRow[]).map((item) => ({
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

  private normalizeItems(items: OrderItem[] | undefined) {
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

  private normalizeNumber(value: unknown) {
    const normalized = Number(value);
    return Number.isFinite(normalized) ? Math.round(normalized) : 0;
  }

  private normalizeText(value: unknown) {
    return typeof value === 'string' ? value.trim() : '';
  }

  private normalizeTotals(totals: OrderTotals | undefined, items: OrderItem[]): OrderTotals {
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
}
