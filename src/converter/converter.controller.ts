import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { ConverterService } from './converter.service.js';

@Controller('converter')
export class ConverterController {
  constructor(private readonly converterService: ConverterService) {}

  @Get()
  convert(@Query('value') value?: string) {
    if (value === undefined || value.trim() === '') {
      throw new BadRequestException('กรุณาระบุ query parameter "value"');
    }

    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new BadRequestException('ค่า value ต้องเป็นตัวเลข');
    }

    return this.converterService.calculateMultiplyByFive(num);
  }

  @Get('trace')
  find() {
    console.log('1 เข้าสู่ Controller');
    const result = this.converterService.doWork();
    console.log('3 กลับมาที่ Controller');
    return result;
  }

  @Post()
  create(@Body() body: unknown) {
    return this.converterService.create();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.converterService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: unknown) {
    return this.converterService.update(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.converterService.remove(+id);
  }
}