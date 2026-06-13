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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentController = void 0;
const common_1 = require("@nestjs/common");
const orders_repository_1 = require("./orders.repository");
let AppointmentController = class AppointmentController {
    constructor(ordersRepository) {
        this.ordersRepository = ordersRepository;
    }
    health() {
        return { status: 'ok', service: 'appointment-service' };
    }
    create(body) {
        return {
            city: body.city || 'Тверь',
            id: `appt_${Date.now()}`,
            name: body.name || 'Клиент',
            service: body.service || 'Диагностика',
            status: 'created',
        };
    }
    createOrder(body) {
        return this.ordersRepository.createOrder(body);
    }
    getOrders(userId) {
        if (!userId?.trim()) {
            throw new common_1.BadRequestException({ message: 'User id is required' });
        }
        return this.ordersRepository.listOrdersByUser(userId);
    }
};
exports.AppointmentController = AppointmentController;
__decorate([
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppointmentController.prototype, "health", null);
__decorate([
    (0, common_1.Post)('appointments'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AppointmentController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('orders'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AppointmentController.prototype, "createOrder", null);
__decorate([
    (0, common_1.Get)('orders/user/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AppointmentController.prototype, "getOrders", null);
exports.AppointmentController = AppointmentController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [orders_repository_1.OrdersRepository])
], AppointmentController);
