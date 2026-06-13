import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import {
  getServiceDetail,
  getServicesCatalog,
  homeProducts,
  reviews,
  serviceHighlights,
} from './catalog.data';

@Controller()
export class CatalogController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'catalog-service' };
  }

  @Get('services')
  services() {
    return serviceHighlights;
  }

  @Get('catalog/services')
  servicesCatalog() {
    return getServicesCatalog();
  }

  @Get('catalog/services/:slug')
  serviceDetail(@Param('slug') slug: string) {
    const detail = getServiceDetail(slug);

    if (!detail) {
      throw new NotFoundException({ message: 'Услуга не найдена' });
    }

    return detail;
  }

  @Get('products')
  products() {
    return homeProducts;
  }

  @Get('reviews')
  reviews() {
    return reviews;
  }
}
