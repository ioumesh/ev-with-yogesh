export const rangePresets = {
  Scooter: {battery:3,consumption:30},
  Motorcycle: {battery:4,consumption:40},
  '3-wheeler': {battery:8,consumption:65},
  Car: {battery:55,consumption:140},
  SUV: {battery:79,consumption:180}
};
export const rangeDefaults={usable:95,health:100,driving:'Mixed',ac:false,load:false,cold:false};
export const driveFactors = { City: 0.95, Mixed: 1, Highway: 1.2 };
export const conditionFactors={ac:1.12,load:1.08,cold:1.15};
export const chargingEfficiency = 0.9;
export const petrolKgPerLitre = 2.31;
export const gridKgPerKWh = 0.716;
export const tools=[
  {kind:'range',title:'EV Range Calculator',url:'/calculator/',description:'Estimate kilometres per charge using your battery capacity, consumption and driving conditions.'},
  {kind:'savings',title:'EV vs Petrol Savings Calculator',url:'/calculator/savings/',description:'Compare running costs per kilometre, monthly and five-year savings, and payback.'}
];
