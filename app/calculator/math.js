import {driveFactors,conditionFactors,chargingEfficiency,petrolKgPerLitre,gridKgPerKWh} from '../../config/calculators.js';

export function estimateRange({ battery, usable, health, consumption, driving, ac, load, cold }) {
  const energy = battery * usable / 100 * health / 100;
  const adjusted = consumption * driveFactors[driving] * (ac ? conditionFactors.ac : 1) * (load ? conditionFactors.load : 1) * (cold ? conditionFactors.cold : 1);
  return { energy, adjusted, ratedRange: energy * 1000 / consumption, range: energy * 1000 / adjusted };
}

export function estimateSavings({ distance, days, petrol, mileage, consumption, tariff, petrolService, evService, premium }) {
  const monthlyDistance = distance * days;
  const petrolPerKm = petrol / mileage + petrolService;
  const electricityPerKm = consumption / 1000 / chargingEfficiency;
  const evPerKm = electricityPerKm * tariff + evService;
  const carbonAvoided = monthlyDistance * 12 * (petrolKgPerLitre / mileage - electricityPerKm * gridKgPerKWh);
  const monthly = monthlyDistance * (petrolPerKm - evPerKm);
  return { monthlyDistance, petrolPerKm, evPerKm, carbonAvoided, monthly, yearly: monthly * 12,
    fiveYears: monthly * 60 - premium,
    payback: premium <= 0 ? 0 : monthly > 0 ? Math.ceil(premium / monthly) : null };
}
