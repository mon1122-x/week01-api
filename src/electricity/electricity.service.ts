import { BadRequestException, Injectable } from '@nestjs/common';

const SERVICE_CHARGES: Record<string, number> = {
  residential: 40,
  business: 90,
};

@Injectable()
export class ElectricityService {
  calculateElectricity(rawUnits?: string, rawType?: string) {
    if (rawUnits === undefined || rawUnits.trim() === '') {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const units = Number(rawUnits);
    if (!Number.isInteger(units) || units < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = (rawType ?? '').trim().toLowerCase();
    if (!(type in SERVICE_CHARGES)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    const firstTier = Math.min(units, 150) * 3;
    const secondTier = Math.max(0, units - 150) * 4;
    const energyCharge = firstTier + secondTier;
    const serviceCharge = SERVICE_CHARGES[type];
    const total = energyCharge + serviceCharge;

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}