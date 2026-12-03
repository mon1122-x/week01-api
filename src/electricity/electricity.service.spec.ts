
import { Test, TestingModule } from '@nestjs/testing';
import { ElectricityService } from './electricity.service.js';

describe('ElectricityService', () => {
  let service: ElectricityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ElectricityService],
    }).compile();

    service = module.get<ElectricityService>(ElectricityService);
  });

  it('ควรสร้าง ElectricityService ได้สำเร็จ', () => {
    expect(service).toBeDefined();
  });

  // ตัวอย่างเคสเทสต์ — แก้ชื่อฟังก์ชันให้ตรงกับใน electricity.service.ts
  // it('โยน BadRequestException เมื่อหน่วยไฟไม่ถูกต้อง', () => {
  //   expect(() => service.calculateElectricity('-5')).toThrow(BadRequestException);
  // });
});