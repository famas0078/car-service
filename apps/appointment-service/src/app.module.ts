import { Module } from '@nestjs/common';
import { AppointmentController } from './appointment.controller';
import { OrdersRepository } from './orders.repository';

@Module({
  controllers: [AppointmentController],
  providers: [OrdersRepository],
})
export class AppModule {}

