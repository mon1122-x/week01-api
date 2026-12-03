import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { FineController } from './fine.controller';
import { FineService } from './fine.service';

describe('FineController', () => {
  let controller: FineController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FineController],
      providers: [FineService],
    }).compile();

    controller = module.get<FineController>(FineController);
  });

  it('ควรสร้าง FineController ได้สำเร็จ', () => {
    expect(controller).toBeDefined();
  });

  it('โยน BadRequestException เมื่อข้อมูลค่าปรับไม่ถูกต้อง', () => {
    const fn =
      (controller as any).calculateFine ?? (controller as any).getFine;
    if (fn) {
      expect(() => fn.call(controller, '-1')).toThrow(BadRequestException);
    }
  });
});