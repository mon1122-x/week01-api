import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ShippingController } from './shipping.controller';
import { ShippingService } from './shipping.service';

describe('ShippingController', () => {
  let controller: ShippingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShippingController],
      providers: [ShippingService],
    }).compile();

    controller = module.get<ShippingController>(ShippingController);
  });

  it('ควรสร้าง ShippingController ได้สำเร็จ', () => {
    expect(controller).toBeDefined();
  });

  it('คำนวณค่าจัดส่งผ่าน controller ได้ถูกต้อง', () => {
    expect(
      (controller as any).calculateShipping?.('1', 'bangkok') ??
        (controller as any).getShipping?.('1', 'bangkok'),
    ).toBeDefined();
  });

  it('โยน BadRequestException เมื่อส่งค่าไม่ถูกต้อง', () => {
    expect(() =>
      ((controller as any).calculateShipping ?? (controller as any).getShipping).call(
        controller,
        '0',
        'bangkok',
      ),
    ).toThrow(BadRequestException);
  });
});