import { HttpService } from '@nestjs/axios';
import { HttpException, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProxyService {
  private readonly authUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
  private readonly catalogUrl = process.env.CATALOG_SERVICE_URL || 'http://localhost:3002';
  private readonly appointmentUrl = process.env.APPOINTMENT_SERVICE_URL || 'http://localhost:3003';

  constructor(private readonly http: HttpService) {}

  async getHome() {
    const [services, products, reviews] = await Promise.all([
      this.get(`${this.catalogUrl}/services`),
      this.get(`${this.catalogUrl}/products`),
      this.get(`${this.catalogUrl}/reviews`),
    ]);

    return { services, products, reviews };
  }

  login(payload: unknown) {
    return this.post(`${this.authUrl}/auth/login`, payload);
  }

  register(payload: unknown) {
    return this.post(`${this.authUrl}/auth/register`, payload);
  }

  getCatalogServices() {
    return this.get(`${this.catalogUrl}/catalog/services`);
  }

  getServiceDetail(slug: string) {
    return this.get(`${this.catalogUrl}/catalog/services/${slug}`);
  }

  createAppointment(payload: unknown) {
    return this.post(`${this.appointmentUrl}/appointments`, payload);
  }

  createOrder(payload: unknown) {
    return this.post(`${this.appointmentUrl}/orders`, payload);
  }

  getOrdersByUser(userId: string) {
    return this.get(`${this.appointmentUrl}/orders/user/${encodeURIComponent(userId)}`);
  }

  private async get(url: string) {
    try {
      const response = await firstValueFrom(this.http.get(url));
      return response.data;
    } catch (error) {
      this.rethrowHttpError(error);
    }
  }

  private async post(url: string, payload: unknown) {
    try {
      const response = await firstValueFrom(this.http.post(url, payload));
      return response.data;
    } catch (error) {
      this.rethrowHttpError(error);
    }
  }

  private rethrowHttpError(error: unknown): never {
    const maybeAxios = error as { response?: { status?: number; data?: unknown }; message?: string };
    const status = maybeAxios.response?.status || 502;
    const data = maybeAxios.response?.data || { message: maybeAxios.message || 'Service unavailable' };
    throw new HttpException(data, status);
  }
}
