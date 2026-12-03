import { BadRequestException, Injectable } from '@nestjs/common';

const ZONE_FEES: Record<string, number> = {
  bangkok: 0,
  north: 10,
  south: 25,
};

@Injectable()
export class ShippingService {
  calculateShipping(rawWeight?: string, rawZone?: string) {
    if (rawWeight === undefined || rawWeight.trim() === '') {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    const weight = Number(rawWeight);
    if (Number.isNaN(weight) || !Number.isFinite(weight) || weight <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    const zone = (rawZone ?? '').trim().toLowerCase();
    if (!(zone in ZONE_FEES)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    const extraKg = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = Math.round(50 + extraKg * 18);
    const zoneFee = Math.round(ZONE_FEES[zone]);
    const total = Math.round(baseFee + zoneFee);

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}