import { BadRequestException, Injectable } from '@nestjs/common';

const FINE_RATES: Record<string, number> = {
  general: 5,
  reserve: 20,
  reference: 50,
};

@Injectable()
export class FineService {
  calculateFine(rawDays?: string, rawType?: string) {
    if (rawDays === undefined || rawDays.trim() === '') {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const days = Number(rawDays);
    if (!Number.isInteger(days) || days < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = (rawType ?? '').trim().toLowerCase();
    if (!(type in FINE_RATES)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    const chargeableDays = days > 3 ? days - 3 : 0;
    const rate = FINE_RATES[type];
    const total = Math.min(500, Math.round(chargeableDays * rate));

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}