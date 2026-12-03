import { Injectable } from '@nestjs/common';

@Injectable()
export class ConverterService {
  calculateMultiplyByFive(value: number) {
    return {
      value,
      result: value * 5,
    };
  }

  doWork() {
    console.log('2 ทำงานใน Service');
    return 'ทำงานเสร็จแล้ว';
  }

  create() {
    return 'This action adds a new converter';
  }

  findAll() {
    return 'This action returns all converter';
  }

  findOne(id: number) {
    return `This action returns a #${id} converter`;
  }

  update(id: number) {
    return `This action updates a #${id} converter`;
  }

  remove(id: number) {
    return `This action removes a #${id} converter`;
  }
}