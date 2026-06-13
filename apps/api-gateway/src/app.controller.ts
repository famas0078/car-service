import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProxyService } from './proxy.service';

@Controller()
export class AppController {
  constructor(private readonly proxy: ProxyService) {}

  @Get('health')
  health() {
    return { status: 'ok', service: 'api-gateway' };
  }

  @Get('home')
  home() {
    return this.proxy.getHome();
  }

  @Get('catalog/services')
  catalogServices() {
    return this.proxy.getCatalogServices();
  }

  @Get('catalog/services/:slug')
  serviceDetail(@Param('slug') slug: string) {
    return this.proxy.getServiceDetail(slug);
  }

  @Post('auth/login')
  login(@Body() payload: unknown) {
    return this.proxy.login(payload);
  }

  @Post('auth/register')
  register(@Body() payload: unknown) {
    return this.proxy.register(payload);
  }

  @Post('appointments')
  appointment(@Body() payload: unknown) {
    return this.proxy.createAppointment(payload);
  }

  @Post('orders')
  createOrder(@Body() payload: unknown) {
    return this.proxy.createOrder(payload);
  }

  @Get('orders/user/:userId')
  getOrdersByUser(@Param('userId') userId: string) {
    return this.proxy.getOrdersByUser(userId);
  }
}

