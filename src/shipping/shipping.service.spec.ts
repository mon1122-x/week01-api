import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ShippingService } from './shipping.service.js'

describe('ShippingService', () => {
  let service: ShippingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ShippingService],
    }).compile();

    service = module.get<ShippingService>(ShippingService);
  });

  it('คำนวณค่าจัดส่งตามน้ำหนักและโซนได้ถูกต้อง', () => {
    expect(service.calculateShipping('1', 'bangkok')).toMatchObject({
      total: 50,
    });
    expect(service.calculateShipping('2.5', 'north')).toMatchObject({
      total: 96,
    });
    expect(service.calculateShipping('0.5', 'south')).toMatchObject({
      total: 75,
    });
  });

  it('โยน BadRequestException เมื่อ weight หรือ zone ไม่ถูกต้อง', () => {
    expect(() => service.calculateShipping('0', 'bangkok')).toThrow(
      BadRequestException,
    );
    expect(() => service.calculateShipping('-1', 'north')).toThrow(
      BadRequestException,
    );
    expect(() => service.calculateShipping('2', 'mars')).toThrow(
      BadRequestException,
    );
  });
});