
import { Test, TestingModule } from '@nestjs/testing';
import { FineService } from './fine.service.js';

describe('FineService', () => {
  let service: FineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FineService],
    }).compile();

    service = module.get<FineService>(FineService);
  });

  it('ควรสร้าง FineService ได้สำเร็จ', () => {
    expect(service).toBeDefined();
  });

  // ตัวอย่างเคสเทสต์ — แก้ชื่อฟังก์ชันให้ตรงกับใน fine.service.ts
  // it('โยน BadRequestException เมื่อข้อมูลนำเข้าไม่ถูกต้อง', () => {
  //   expect(() => service.calculateFine('-1')).toThrow(BadRequestException);
  // });
});