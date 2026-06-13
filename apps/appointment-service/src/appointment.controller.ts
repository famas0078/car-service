import { BadRequestException, Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrderDto, OrdersRepository } from './orders.repository';

type AppointmentDto = {
  city?: string;
  name?: string;
  service?: string;
};

@Controller()
export class AppointmentController {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  @Get('health')
  health() {
    return { status: 'ok', service: 'appointment-service' };
  }

  @Post('appointments')
  create(@Body() body: AppointmentDto) {
    return {
      city: body.city || 'Тверь',
      id: `appt_${Date.now()}`,
      name: body.name || 'Клиент',
      service: body.service || 'Диагностика',
      status: 'created',
    };
  }

  @Post('orders')
  createOrder(@Body() body: OrderDto) {
    return this.ordersRepository.createOrder(body);
  }

  @Get('orders/user/:userId')
  getOrders(@Param('userId') userId: string) {
    if (!userId?.trim()) {
      throw new BadRequestException({ message: 'User id is required' });
    }

    return this.ordersRepository.listOrdersByUser(userId);
  }
}
