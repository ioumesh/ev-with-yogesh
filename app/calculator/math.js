export const driveFactors = { City: 0.95, Mixed: 1, Highway: 1.2 };
export const chargingEfficiency = 0.9;

export function estimateRange({ battery, usable, health, consumption, driving, ac, load, cold }) {
  const energy = battery * usable / 100 * health / 100;
  const adjusted = consumption * driveFactors[driving] * (ac ? 1.12 : 1) * (load ? 1.08 : 1) * (cold ? 1.15 : 1);
  return { energy, adjusted, ratedRange: energy * 1000 / consumption, range: energy * 1000 / adjusted };
}

export function estimateSavings({ distance, days, petrol, mileage, consumption, tariff, petrolService, evService, premium }) {
  const monthlyDistance = distance * days;
  const petrolPerKm = petrol / mileage + petrolService;
  const evPerKm = consumption / 1000 / chargingEfficiency * tariff + evService;
  const monthly = monthlyDistance * (petrolPerKm - evPerKm);
  return { monthlyDistance, petrolPerKm, evPerKm, monthly, yearly: monthly * 12,
    fiveYears: monthly * 60 - premium,
    payback: premium <= 0 ? 0 : monthly > 0 ? Math.ceil(premium / monthly) : null };
}
