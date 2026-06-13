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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const users = [
    {
        id: 'u_demo',
        email: 'demo@hotline.local',
        phone: '+79000000000',
        password: 'Password123',
    },
];
function normalizeEmail(email) {
    return (email || '').trim().toLowerCase();
}
function normalizeRussianPhone(phone) {
    const raw = (phone || '').replace(/[^\d+]/g, '');
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 11 && digits.startsWith('8')) {
        return `+7${digits.slice(1)}`;
    }
    if (digits.length === 11 && digits.startsWith('7')) {
        return `+${digits}`;
    }
    if (digits.length === 10 && digits.startsWith('9')) {
        return `+7${digits}`;
    }
    return '';
}
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePassword(password) {
    return typeof password === 'string' && password.length >= 8;
}
let AuthController = class AuthController {
    health() {
        return { status: 'ok', service: 'auth-service' };
    }
    login(body) {
        const email = normalizeEmail(body.email);
        if (!validateEmail(email)) {
            throw new common_1.BadRequestException({ field: 'email', message: 'Введите корректную почту' });
        }
        if (!validatePassword(body.password)) {
            throw new common_1.BadRequestException({ field: 'password', message: 'Пароль должен быть не короче 8 символов' });
        }
        const user = users.find((item) => item.email === email && item.password === body.password);
        if (!user) {
            throw new common_1.UnauthorizedException({ field: 'form', message: 'Неверная почта или пароль' });
        }
        return {
            accessToken: `demo-token-${user.id}`,
            user: {
                id: user.id,
                email: user.email,
                phone: user.phone,
                name: 'Hotline Client',
            },
        };
    }
    register(body) {
        const email = normalizeEmail(body.email);
        const phone = normalizeRussianPhone(body.phone);
        if (!phone) {
            throw new common_1.BadRequestException({ field: 'phone', message: 'Введите российский номер телефона' });
        }
        if (!validateEmail(email)) {
            throw new common_1.BadRequestException({ field: 'email', message: 'Введите корректную почту' });
        }
        if (!validatePassword(body.password)) {
            throw new common_1.BadRequestException({ field: 'password', message: 'Пароль должен быть не короче 8 символов' });
        }
        if (body.password !== body.repeatPassword) {
            throw new common_1.BadRequestException({ field: 'repeatPassword', message: 'Пароли не совпадают' });
        }
        if (users.some((user) => user.email === email)) {
            throw new common_1.ConflictException({ field: 'email', message: 'Почта уже используется' });
        }
        if (users.some((user) => user.phone === phone)) {
            throw new common_1.ConflictException({ field: 'phone', message: 'Телефон уже используется' });
        }
        const password = body.password || '';
        const user = {
            id: `u_${Date.now()}`,
            email,
            phone,
            password,
        };
        users.push(user);
        return {
            accessToken: `demo-token-${user.id}`,
            user: {
                id: user.id,
                email: user.email,
                phone: user.phone,
            },
        };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "health", null);
__decorate([
    (0, common_1.Post)('auth/login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('auth/register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)()
], AuthController);
