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
exports.ProxyService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let ProxyService = class ProxyService {
    constructor(http) {
        this.http = http;
        this.authUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
        this.catalogUrl = process.env.CATALOG_SERVICE_URL || 'http://localhost:3002';
        this.appointmentUrl = process.env.APPOINTMENT_SERVICE_URL || 'http://localhost:3003';
    }
    async getHome() {
        const [services, products, reviews] = await Promise.all([
            this.get(`${this.catalogUrl}/services`),
            this.get(`${this.catalogUrl}/products`),
            this.get(`${this.catalogUrl}/reviews`),
        ]);
        return { services, products, reviews };
    }
    login(payload) {
        return this.post(`${this.authUrl}/auth/login`, payload);
    }
    register(payload) {
        return this.post(`${this.authUrl}/auth/register`, payload);
    }
    getCatalogServices() {
        return this.get(`${this.catalogUrl}/catalog/services`);
    }
    getServiceDetail(slug) {
        return this.get(`${this.catalogUrl}/catalog/services/${slug}`);
    }
    createAppointment(payload) {
        return this.post(`${this.appointmentUrl}/appointments`, payload);
    }
    createOrder(payload) {
        return this.post(`${this.appointmentUrl}/orders`, payload);
    }
    getOrdersByUser(userId) {
        return this.get(`${this.appointmentUrl}/orders/user/${encodeURIComponent(userId)}`);
    }
    async get(url) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.http.get(url));
            return response.data;
        }
        catch (error) {
            this.rethrowHttpError(error);
        }
    }
    async post(url, payload) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.http.post(url, payload));
            return response.data;
        }
        catch (error) {
            this.rethrowHttpError(error);
        }
    }
    rethrowHttpError(error) {
        const maybeAxios = error;
        const status = maybeAxios.response?.status || 502;
        const data = maybeAxios.response?.data || { message: maybeAxios.message || 'Service unavailable' };
        throw new common_1.HttpException(data, status);
    }
};
exports.ProxyService = ProxyService;
exports.ProxyService = ProxyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], ProxyService);
//# sourceMappingURL=proxy.service.js.map