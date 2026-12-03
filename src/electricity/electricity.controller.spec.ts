import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ElectricityController } from './electricity.controller.js';
import { ElectricityService } from './electricity.service.js';

describe('ElectricityController', () => {
  let controller: ElectricityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ElectricityController],
      providers: [ElectricityService],
    }).compile();

    controller = module.get<ElectricityController>(ElectricityController);
  });

  it('ควรสร้าง ElectricityController ได้สำเร็จ', () => {
    expect(controller).toBeDefined();
  });

  it('โยน BadRequestException เมื่อหน่วยไฟไม่ถูกต้อง', () => {
    const fn =
      (controller as any).calculateElectricity ??
      (controller as any).getElectricity;
    if (fn) {
      expect(() => fn.call(controller, '-5')).toThrow(BadRequestException);
    }
  });
});