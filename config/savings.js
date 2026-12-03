export const savingsPresets = {
  Scooter: {consumption:30,mileage:45,petrolService:0.5,evService:0.2,premium:20000},
  Motorcycle: {consumption:40,mileage:40,petrolService:0.6,evService:0.25,premium:30000},
  Car: {consumption:140,mileage:15,petrolService:1.2,evService:0.6,premium:150000}
};

export const savingsFields = {
  distance: ['Daily distance','km',1000],
  days: ['Driving days per month','days',31],
  petrol: ['Petrol price','₹/L',500,.01],
  mileage: ['Petrol mileage','km/L',250,.1,.1],
  consumption: ['EV consumption','Wh/km',1000,1,1],
  tariff: ['Electricity tariff','₹/kWh',100,.01],
  petrolService: ['Petrol servicing','₹/km',100,.01],
  evService: ['EV servicing','₹/km',100,.01],
  premium: ['EV purchase price minus petrol','₹',10000000,1,-10000000]
};

export function readSavingsSettings(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const requested = params.get('vehicle');
  const vehicle = Object.hasOwn(savingsPresets,requested)?requested:'Scooter';
  const values = {...savingsPresets[vehicle],distance:40,days:26,petrol:100,tariff:8};
  for (const [key,[,,max,,min=0]] of Object.entries(savingsFields)) {
    const raw=params.get(key);
    const value=Number(raw);
    if(raw?.trim() && Number.isFinite(value) && value>=min && value<=max) values[key]=value;
  }
  return {vehicle,values};
}

export function shareSavingsResult(currentUrl,vehicle,values) {
  const url=new URL(currentUrl);
  url.hash=new URLSearchParams({vehicle,...values}).toString();
  return url.href;
}
