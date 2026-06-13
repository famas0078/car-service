import { BadRequestException, Body, ConflictException, Controller, Get, Post, UnauthorizedException } from '@nestjs/common';

type UserRecord = {
  id: string;
  email: string;
  phone: string;
  password: string;
};

const users: UserRecord[] = [
  {
    id: 'u_demo',
    email: 'demo@hotline.local',
    phone: '+79000000000',
    password: 'Password123',
  },
];

function normalizeEmail(email?: string) {
  return (email || '').trim().toLowerCase();
}

function normalizeRussianPhone(phone?: string) {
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

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password?: string) {
  return typeof password === 'string' && password.length >= 8;
}

@Controller()
export class AuthController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'auth-service' };
  }

  @Post('auth/login')
  login(@Body() body: { email?: string; password?: string }) {
    const email = normalizeEmail(body.email);

    if (!validateEmail(email)) {
      throw new BadRequestException({ field: 'email', message: 'Введите корректную почту' });
    }

    if (!validatePassword(body.password)) {
      throw new BadRequestException({ field: 'password', message: 'Пароль должен быть не короче 8 символов' });
    }

    const user = users.find((item) => item.email === email && item.password === body.password);

    if (!user) {
      throw new UnauthorizedException({ field: 'form', message: 'Неверная почта или пароль' });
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

  @Post('auth/register')
  register(@Body() body: { email?: string; phone?: string; password?: string; repeatPassword?: string }) {
    const email = normalizeEmail(body.email);
    const phone = normalizeRussianPhone(body.phone);

    if (!phone) {
      throw new BadRequestException({ field: 'phone', message: 'Введите российский номер телефона' });
    }

    if (!validateEmail(email)) {
      throw new BadRequestException({ field: 'email', message: 'Введите корректную почту' });
    }

    if (!validatePassword(body.password)) {
      throw new BadRequestException({ field: 'password', message: 'Пароль должен быть не короче 8 символов' });
    }

    if (body.password !== body.repeatPassword) {
      throw new BadRequestException({ field: 'repeatPassword', message: 'Пароли не совпадают' });
    }

    if (users.some((user) => user.email === email)) {
      throw new ConflictException({ field: 'email', message: 'Почта уже используется' });
    }

    if (users.some((user) => user.phone === phone)) {
      throw new ConflictException({ field: 'phone', message: 'Телефон уже используется' });
    }

    const password = body.password || '';

    const user: UserRecord = {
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
}
