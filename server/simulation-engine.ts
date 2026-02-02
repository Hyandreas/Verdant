import type {
  SimulationInput,
  SimulationResult,
  GrowthDataPoint,
  TimelineEvent,
  Risk,
  CarePlanItem,
  SpeciesProfile,
  ClimateData,
  OutcomeStatus,
  SpeciesRecommendation,
} from "@shared/schema";

const speciesProfiles: SpeciesProfile[] = [
  {
    id: "red-maple",
    commonName: "Red Maple",
    scientificName: "Acer rubrum",
    minTempF: -40,
    maxTempF: 100,
    minPrecipInches: 30,
    maxPrecipInches: 60,
    droughtTolerance: 0.4,
    floodTolerance: 0.8,
    saltTolerance: 0.3,
    shadeTolerance: 0.6,
    maxHeightFt: 70,
    maxCanopyFt: 40,
    maxDbhInches: 30,
    growthRate: "fast",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Eastern North America"],
    description: "A versatile, fast-growing deciduous tree known for brilliant fall color. Tolerates wet soils well."
  },
  {
    id: "white-oak",
    commonName: "White Oak",
    scientificName: "Quercus alba",
    minTempF: -30,
    maxTempF: 100,
    minPrecipInches: 35,
    maxPrecipInches: 55,
    droughtTolerance: 0.6,
    floodTolerance: 0.3,
    saltTolerance: 0.2,
    shadeTolerance: 0.5,
    maxHeightFt: 80,
    maxCanopyFt: 80,
    maxDbhInches: 48,
    growthRate: "slow",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Eastern North America"],
    description: "A majestic, long-lived oak with excellent wildlife value. Slow growing but extremely durable."
  },
  {
    id: "eastern-redbud",
    commonName: "Eastern Redbud",
    scientificName: "Cercis canadensis",
    minTempF: -20,
    maxTempF: 100,
    minPrecipInches: 25,
    maxPrecipInches: 50,
    droughtTolerance: 0.5,
    floodTolerance: 0.3,
    saltTolerance: 0.2,
    shadeTolerance: 0.7,
    maxHeightFt: 30,
    maxCanopyFt: 35,
    maxDbhInches: 12,
    growthRate: "medium",
    recommendedPlantingMonths: [3, 4, 9, 10],
    nativeRegions: ["Eastern North America"],
    description: "Beautiful small tree with stunning pink spring flowers. Excellent understory tree."
  },
  {
    id: "bald-cypress",
    commonName: "Bald Cypress",
    scientificName: "Taxodium distichum",
    minTempF: -20,
    maxTempF: 105,
    minPrecipInches: 30,
    maxPrecipInches: 70,
    droughtTolerance: 0.4,
    floodTolerance: 1.0,
    saltTolerance: 0.4,
    shadeTolerance: 0.4,
    maxHeightFt: 70,
    maxCanopyFt: 30,
    maxDbhInches: 36,
    growthRate: "medium",
    recommendedPlantingMonths: [2, 3, 4, 11, 12],
    nativeRegions: ["Southeast US"],
    description: "A deciduous conifer that thrives in wet conditions. Develops beautiful cinnamon bark with age."
  },
  {
    id: "sugar-maple",
    commonName: "Sugar Maple",
    scientificName: "Acer saccharum",
    minTempF: -40,
    maxTempF: 90,
    minPrecipInches: 30,
    maxPrecipInches: 50,
    droughtTolerance: 0.3,
    floodTolerance: 0.2,
    saltTolerance: 0.1,
    shadeTolerance: 0.8,
    maxHeightFt: 80,
    maxCanopyFt: 50,
    maxDbhInches: 36,
    growthRate: "slow",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Eastern North America"],
    description: "The quintessential fall color tree and source of maple syrup. Sensitive to road salt and pollution."
  },
  {
    id: "live-oak",
    commonName: "Southern Live Oak",
    scientificName: "Quercus virginiana",
    minTempF: 10,
    maxTempF: 110,
    minPrecipInches: 30,
    maxPrecipInches: 65,
    droughtTolerance: 0.8,
    floodTolerance: 0.5,
    saltTolerance: 0.7,
    shadeTolerance: 0.4,
    maxHeightFt: 60,
    maxCanopyFt: 120,
    maxDbhInches: 72,
    growthRate: "medium",
    recommendedPlantingMonths: [11, 12, 1, 2, 3],
    nativeRegions: ["Southeast US Coast"],
    description: "Iconic evergreen oak of the Deep South with massive spreading branches. Very long-lived."
  },
  {
    id: "colorado-blue-spruce",
    commonName: "Colorado Blue Spruce",
    scientificName: "Picea pungens",
    minTempF: -40,
    maxTempF: 95,
    minPrecipInches: 15,
    maxPrecipInches: 35,
    droughtTolerance: 0.6,
    floodTolerance: 0.2,
    saltTolerance: 0.3,
    shadeTolerance: 0.3,
    maxHeightFt: 60,
    maxCanopyFt: 20,
    maxDbhInches: 24,
    growthRate: "slow",
    recommendedPlantingMonths: [3, 4, 9, 10],
    nativeRegions: ["Rocky Mountains"],
    description: "Beautiful silvery-blue evergreen. Prefers cooler climates and well-drained soil."
  },
  {
    id: "tulip-tree",
    commonName: "Tulip Tree",
    scientificName: "Liriodendron tulipifera",
    minTempF: -20,
    maxTempF: 100,
    minPrecipInches: 40,
    maxPrecipInches: 60,
    droughtTolerance: 0.3,
    floodTolerance: 0.4,
    saltTolerance: 0.2,
    shadeTolerance: 0.3,
    maxHeightFt: 100,
    maxCanopyFt: 40,
    maxDbhInches: 48,
    growthRate: "fast",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Eastern North America"],
    description: "One of the tallest eastern hardwoods with unique tulip-shaped flowers. Fast grower."
  },
  {
    id: "flowering-dogwood",
    commonName: "Flowering Dogwood",
    scientificName: "Cornus florida",
    minTempF: -20,
    maxTempF: 95,
    minPrecipInches: 35,
    maxPrecipInches: 55,
    droughtTolerance: 0.3,
    floodTolerance: 0.2,
    saltTolerance: 0.1,
    shadeTolerance: 0.8,
    maxHeightFt: 30,
    maxCanopyFt: 35,
    maxDbhInches: 12,
    growthRate: "slow",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Eastern North America"],
    description: "Beloved ornamental with showy spring bracts. Best as an understory tree with afternoon shade."
  },
  {
    id: "river-birch",
    commonName: "River Birch",
    scientificName: "Betula nigra",
    minTempF: -30,
    maxTempF: 100,
    minPrecipInches: 30,
    maxPrecipInches: 55,
    droughtTolerance: 0.4,
    floodTolerance: 0.9,
    saltTolerance: 0.3,
    shadeTolerance: 0.4,
    maxHeightFt: 70,
    maxCanopyFt: 50,
    maxDbhInches: 24,
    growthRate: "fast",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Eastern North America"],
    description: "Attractive exfoliating bark and excellent heat tolerance for a birch. Thrives in wet sites."
  },
  {
    id: "japanese-maple",
    commonName: "Japanese Maple",
    scientificName: "Acer palmatum",
    minTempF: -10,
    maxTempF: 90,
    minPrecipInches: 35,
    maxPrecipInches: 60,
    droughtTolerance: 0.3,
    floodTolerance: 0.2,
    saltTolerance: 0.2,
    shadeTolerance: 0.7,
    maxHeightFt: 25,
    maxCanopyFt: 25,
    maxDbhInches: 12,
    growthRate: "slow",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["Japan", "Korea"],
    description: "Elegant ornamental with delicate foliage. Needs protection from harsh afternoon sun and wind."
  },
  {
    id: "sweetgum",
    commonName: "American Sweetgum",
    scientificName: "Liquidambar styraciflua",
    minTempF: -20,
    maxTempF: 105,
    minPrecipInches: 35,
    maxPrecipInches: 60,
    droughtTolerance: 0.5,
    floodTolerance: 0.6,
    saltTolerance: 0.3,
    shadeTolerance: 0.4,
    maxHeightFt: 80,
    maxCanopyFt: 50,
    maxDbhInches: 36,
    growthRate: "medium",
    recommendedPlantingMonths: [2, 3, 4, 11, 12],
    nativeRegions: ["Eastern US"],
    description: "Star-shaped leaves with excellent fall color. Adaptable but produces spiky fruit balls."
  },
  {
    id: "dawn-redwood",
    commonName: "Dawn Redwood",
    scientificName: "Metasequoia glyptostroboides",
    minTempF: -25,
    maxTempF: 100,
    minPrecipInches: 35,
    maxPrecipInches: 60,
    droughtTolerance: 0.4,
    floodTolerance: 0.7,
    saltTolerance: 0.2,
    shadeTolerance: 0.3,
    maxHeightFt: 100,
    maxCanopyFt: 25,
    maxDbhInches: 36,
    growthRate: "fast",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["China"],
    description: "A living fossil deciduous conifer. Fast growing with beautiful feathery foliage turning bronze in fall."
  },
  {
    id: "ginkgo",
    commonName: "Ginkgo",
    scientificName: "Ginkgo biloba",
    minTempF: -30,
    maxTempF: 100,
    minPrecipInches: 25,
    maxPrecipInches: 50,
    droughtTolerance: 0.7,
    floodTolerance: 0.3,
    saltTolerance: 0.5,
    shadeTolerance: 0.4,
    maxHeightFt: 80,
    maxCanopyFt: 40,
    maxDbhInches: 36,
    growthRate: "slow",
    recommendedPlantingMonths: [3, 4, 10, 11],
    nativeRegions: ["China"],
    description: "Ancient species with unique fan-shaped leaves. Extremely tough urban tree (plant male cultivars)."
  },
  {
    id: "crepe-myrtle",
    commonName: "Crepe Myrtle",
    scientificName: "Lagerstroemia indica",
    minTempF: 0,
    maxTempF: 110,
    minPrecipInches: 30,
    maxPrecipInches: 55,
    droughtTolerance: 0.7,
    floodTolerance: 0.3,
    saltTolerance: 0.4,
    shadeTolerance: 0.2,
    maxHeightFt: 25,
    maxCanopyFt: 20,
    maxDbhInches: 10,
    growthRate: "fast",
    recommendedPlantingMonths: [3, 4, 5, 10, 11],
    nativeRegions: ["Asia", "Australia"],
    description: "Stunning summer flowers and attractive bark. Heat lover that needs full sun for best blooming."
  },
  {
    id: "norway-spruce",
    commonName: "Norway Spruce",
    scientificName: "Picea abies",
    minTempF: -40,
    maxTempF: 85,
    minPrecipInches: 25,
    maxPrecipInches: 50,
    droughtTolerance: 0.4,
    floodTolerance: 0.2,
    saltTolerance: 0.3,
    shadeTolerance: 0.5,
    maxHeightFt: 80,
    maxCanopyFt: 30,
    maxDbhInches: 36,
    growthRate: "fast",
    recommendedPlantingMonths: [3, 4, 9, 10],
    nativeRegions: ["Northern Europe"],
    description: "Classic pyramidal evergreen with graceful drooping branches. Good windbreak tree."
  }
];

export function getSpeciesById(id: string): SpeciesProfile | undefined {
  return speciesProfiles.find(s => s.id === id);
}

export function getAllSpecies(): SpeciesProfile[] {
  return speciesProfiles;
}

export async function fetchClimateData(lat: number, lon: number): Promise<ClimateData> {
  try {
    const url = `https://api.open-meteo.com/v1/climate?latitude=${lat}&longitude=${lon}&models=EC_Earth3P_HR&start_date=2020-01-01&end_date=2023-12-31&monthly=temperature_2m_mean,precipitation_sum`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch climate data");
    }
    
    const data = await response.json();
    
    const monthlyTemps: number[] = new Array(12).fill(0);
    const monthlyPrecip: number[] = new Array(12).fill(0);
    const monthCounts: number[] = new Array(12).fill(0);
    
    if (data.monthly && data.monthly.time) {
      for (let i = 0; i < data.monthly.time.length; i++) {
        const date = new Date(data.monthly.time[i]);
        const month = date.getMonth();
        
        if (data.monthly.temperature_2m_mean && data.monthly.temperature_2m_mean[i] !== null) {
          const tempC = data.monthly.temperature_2m_mean[i];
          const tempF = (tempC * 9/5) + 32;
          monthlyTemps[month] += tempF;
          monthCounts[month]++;
        }
        
        if (data.monthly.precipitation_sum && data.monthly.precipitation_sum[i] !== null) {
          const precipMm = data.monthly.precipitation_sum[i];
          const precipInches = precipMm / 25.4;
          monthlyPrecip[month] += precipInches;
        }
      }
    }
    
    const avgMonthlyTemps = monthlyTemps.map((sum, i) => 
      monthCounts[i] > 0 ? sum / monthCounts[i] : 60
    );
    const avgMonthlyPrecip = monthlyPrecip.map((sum, i) => 
      monthCounts[i] > 0 ? sum / monthCounts[i] : 3
    );
    
    const winterMinF = Math.min(...avgMonthlyTemps.slice(0, 3), ...avgMonthlyTemps.slice(11)) - 15;
    const summerMaxF = Math.max(...avgMonthlyTemps.slice(5, 9)) + 15;
    const annualPrecipInches = avgMonthlyPrecip.reduce((a, b) => a + b, 0);
    
    return {
      winterMinF,
      summerMaxF,
      annualPrecipInches,
      avgMonthlyTemps,
      avgMonthlyPrecip,
    };
  } catch (error) {
    console.error("Climate fetch error:", error);
    return {
      winterMinF: 20,
      summerMaxF: 90,
      annualPrecipInches: 40,
      avgMonthlyTemps: [35, 38, 45, 55, 65, 75, 82, 80, 72, 60, 48, 38],
      avgMonthlyPrecip: [3, 3, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3],
    };
  }
}

function calculateWinterHardiness(species: SpeciesProfile, climate: ClimateData): number {
  const margin = climate.winterMinF - species.minTempF;
  if (margin >= 20) return 1.0;
  if (margin >= 10) return 0.9;
  if (margin >= 0) return 0.7;
  if (margin >= -10) return 0.4;
  if (margin >= -20) return 0.2;
  return 0.0;
}

function calculateSummerTolerance(species: SpeciesProfile, climate: ClimateData): number {
  const margin = species.maxTempF - climate.summerMaxF;
  if (margin >= 15) return 1.0;
  if (margin >= 10) return 0.9;
  if (margin >= 5) return 0.8;
  if (margin >= 0) return 0.6;
  if (margin >= -5) return 0.4;
  return 0.2;
}

function calculatePrecipitationMatch(species: SpeciesProfile, climate: ClimateData): number {
  const precip = climate.annualPrecipInches;
  if (precip >= species.minPrecipInches && precip <= species.maxPrecipInches) {
    return 1.0;
  }
  
  if (precip < species.minPrecipInches) {
    const deficit = species.minPrecipInches - precip;
    const deficitRatio = deficit / species.minPrecipInches;
    return Math.max(0.1, 1.0 - deficitRatio) * (0.5 + 0.5 * species.droughtTolerance);
  }
  
  const excess = precip - species.maxPrecipInches;
  const excessRatio = excess / species.maxPrecipInches;
  return Math.max(0.1, 1.0 - excessRatio * 0.5) * (0.5 + 0.5 * species.floodTolerance);
}

function calculatePlantingSeasonMatch(species: SpeciesProfile, plantingMonth: number): number {
  if (species.recommendedPlantingMonths.includes(plantingMonth)) {
    return 1.0;
  }
  
  const distances = species.recommendedPlantingMonths.map(m => {
    const diff = Math.abs(m - plantingMonth);
    return Math.min(diff, 12 - diff);
  });
  const minDistance = Math.min(...distances);
  
  if (minDistance === 1) return 0.8;
  if (minDistance === 2) return 0.6;
  if (minDistance === 3) return 0.4;
  return 0.3;
}

function calculateSiteModifier(
  species: SpeciesProfile,
  siteConditions: SimulationInput["siteConditions"]
): number {
  let modifier = 1.0;
  
  if (!siteConditions.fullSun && species.shadeTolerance < 0.5) {
    modifier *= 0.7;
  } else if (siteConditions.fullSun && species.shadeTolerance > 0.7) {
    modifier *= 0.9;
  }
  
  if (siteConditions.soggySoil) {
    modifier *= 0.5 + 0.5 * species.floodTolerance;
  }
  
  if (siteConditions.nearRoadSalt) {
    modifier *= 0.5 + 0.5 * species.saltTolerance;
  }
  
  return modifier;
}

function getCareModifier(careLevel: SimulationInput["careLevel"]): number {
  switch (careLevel) {
    case "ideal": return 1.2;
    case "basic": return 1.0;
    case "none": return 0.7;
  }
}

interface SimulationState {
  alive: boolean;
  health: number;
  heightFt: number;
  canopyFt: number;
  dbhInches: number;
  events: TimelineEvent[];
}

function runSingleSimulation(
  species: SpeciesProfile,
  climate: ClimateData,
  input: SimulationInput,
  suitabilityScore: number,
  careMod: number
): SimulationState[] {
  const states: SimulationState[] = [];
  
  const growthRateMultiplier = {
    slow: 0.015,
    medium: 0.025,
    fast: 0.04,
  }[species.growthRate];
  
  let state: SimulationState = {
    alive: true,
    health: 0.8 + 0.2 * suitabilityScore,
    heightFt: 6,
    canopyFt: 3,
    dbhInches: 1,
    events: [],
  };
  
  const plantingDate = new Date(input.plantingDate);
  const startMonth = plantingDate.getMonth();
  
  for (let month = 0; month <= input.timeHorizonMonths; month++) {
    const currentMonth = (startMonth + month) % 12;
    
    if (!state.alive) {
      states.push({ ...state, events: [] });
      continue;
    }
    
    const monthEvents: TimelineEvent[] = [];
    
    const droughtChance = 0.02 * (1 - species.droughtTolerance) * (currentMonth >= 5 && currentMonth <= 8 ? 2 : 0.5);
    if (Math.random() < droughtChance) {
      const severity = Math.random() < 0.3 ? "high" : Math.random() < 0.6 ? "medium" : "low";
      const damagePercent = severity === "high" ? 15 : severity === "medium" ? 8 : 3;
      const healthBefore = state.health;
      state.health -= damagePercent / 100;
      const survived = state.health > 0.1;
      monthEvents.push({
        month,
        type: "drought",
        severity,
        description: `${severity === "high" ? "Severe" : severity === "medium" ? "Moderate" : "Mild"} drought stress occurred.`,
        event: "drought",
        survived,
        damagePercent,
      });
    }
    
    const heatwaveChance = 0.015 * (currentMonth >= 6 && currentMonth <= 8 ? 2 : 0.2);
    if (Math.random() < heatwaveChance) {
      const severity = Math.random() < 0.2 ? "high" : Math.random() < 0.5 ? "medium" : "low";
      const impact = (1 - (species.maxTempF - climate.summerMaxF) / 30) * 0.1;
      const damagePercent = Math.round(Math.max(0, impact) * (severity === "high" ? 15 : severity === "medium" ? 10 : 5));
      state.health -= damagePercent / 100;
      const survived = state.health > 0.1;
      monthEvents.push({
        month,
        type: "heatwave",
        severity,
        description: `${severity === "high" ? "Extreme" : severity === "medium" ? "Significant" : "Brief"} heatwave affected the tree.`,
        event: "heatwave",
        survived,
        damagePercent,
      });
    }
    
    const frostChance = 0.02 * (currentMonth <= 2 || currentMonth >= 10 ? 2 : 0.1);
    if (Math.random() < frostChance) {
      const severity = Math.random() < 0.2 ? "high" : Math.random() < 0.5 ? "medium" : "low";
      const hardiness = calculateWinterHardiness(species, climate);
      const damagePercent = Math.round((1 - hardiness) * 15 * (severity === "high" ? 1.5 : severity === "medium" ? 1 : 0.5));
      state.health -= damagePercent / 100;
      const survived = state.health > 0.1;
      monthEvents.push({
        month,
        type: "frost",
        severity,
        description: `${severity === "high" ? "Hard" : severity === "medium" ? "Moderate" : "Light"} frost damaged some tissue.`,
        event: "frost",
        survived,
        damagePercent,
      });
    }
    
    const pestChance = 0.008;
    if (Math.random() < pestChance) {
      const severity = Math.random() < 0.15 ? "high" : Math.random() < 0.4 ? "medium" : "low";
      const damagePercent = severity === "high" ? 20 : severity === "medium" ? 10 : 4;
      state.health -= damagePercent / 100;
      const survived = state.health > 0.1;
      monthEvents.push({
        month,
        type: "pest",
        severity,
        description: `${severity === "high" ? "Severe" : severity === "medium" ? "Notable" : "Minor"} pest or disease issue detected.`,
        event: "pest",
        survived,
        damagePercent,
      });
    }
    
    const stormChance = 0.005;
    if (Math.random() < stormChance) {
      const severity = Math.random() < 0.1 ? "high" : Math.random() < 0.3 ? "medium" : "low";
      const damagePercent = severity === "high" ? 25 : severity === "medium" ? 10 : 3;
      state.health -= damagePercent / 100;
      const survived = state.health > 0.1;
      monthEvents.push({
        month,
        type: "storm",
        severity,
        description: `${severity === "high" ? "Major" : severity === "medium" ? "Moderate" : "Minor"} storm caused ${severity === "high" ? "significant branch" : "minor"} damage.`,
        event: "storm",
        survived,
        damagePercent,
      });
    }
    
    const humanDamageChance = 0.0005;
    if (Math.random() < humanDamageChance) {
      const damagePercent = 30;
      state.health -= damagePercent / 100;
      const survived = state.health > 0.1;
      monthEvents.push({
        month,
        type: "human_damage",
        severity: "high",
        description: "Accidental damage from human activity (equipment, vehicle, etc.).",
        event: "human_damage",
        survived,
        damagePercent,
      });
    }
    
    if (careMod >= 1.0 && state.health < 0.9 && Math.random() < 0.1) {
      state.health = Math.min(1.0, state.health + 0.05);
    }
    
    state.health = Math.max(0, Math.min(1.0, state.health));
    
    if (state.health <= 0.1) {
      state.alive = false;
      monthEvents.push({
        month,
        type: "damage",
        severity: "high",
        description: "The tree did not survive accumulated stresses.",
      });
    }
    
    if (state.alive && state.health > 0.3) {
      const effectiveGrowthRate = growthRateMultiplier * suitabilityScore * careMod * state.health;
      
      const heightRatio = state.heightFt / species.maxHeightFt;
      const heightGrowth = effectiveGrowthRate * species.maxHeightFt * (1 - heightRatio);
      state.heightFt = Math.min(species.maxHeightFt, state.heightFt + heightGrowth);
      
      const canopyRatio = state.canopyFt / species.maxCanopyFt;
      const canopyGrowth = effectiveGrowthRate * species.maxCanopyFt * (1 - canopyRatio) * 0.8;
      state.canopyFt = Math.min(species.maxCanopyFt, state.canopyFt + canopyGrowth);
      
      const dbhRatio = state.dbhInches / species.maxDbhInches;
      const dbhGrowth = effectiveGrowthRate * species.maxDbhInches * (1 - dbhRatio) * 0.5;
      state.dbhInches = Math.min(species.maxDbhInches, state.dbhInches + dbhGrowth);
    }
    
    states.push({ ...state, events: monthEvents });
  }
  
  return states;
}

function generateRisks(
  species: SpeciesProfile,
  climate: ClimateData,
  input: SimulationInput,
  climateMatch: SimulationResult["climateMatch"]
): Risk[] {
  const risks: Risk[] = [];
  
  if (climateMatch.winterHardiness < 0.6) {
    risks.push({
      name: "Cold Damage",
      level: climateMatch.winterHardiness < 0.3 ? "high" : "medium",
      description: `Winter temperatures may drop below this species' tolerance. Consider protective measures or a hardier species.`,
    });
  }
  
  if (climateMatch.summerTolerance < 0.6) {
    risks.push({
      name: "Heat Stress",
      level: climateMatch.summerTolerance < 0.3 ? "high" : "medium",
      description: `Summer temperatures may exceed what this species prefers. Provide afternoon shade if possible.`,
    });
  }
  
  if (climateMatch.precipitationMatch < 0.6) {
    const isTooDry = climate.annualPrecipInches < species.minPrecipInches;
    risks.push({
      name: isTooDry ? "Drought Risk" : "Waterlogging Risk",
      level: climateMatch.precipitationMatch < 0.3 ? "high" : "medium",
      description: isTooDry
        ? `Rainfall is below optimal. Supplemental watering will be essential.`
        : `Rainfall is above optimal. Ensure good drainage to prevent root rot.`,
    });
  }
  
  if (climateMatch.plantingSeasonMatch < 0.7) {
    risks.push({
      name: "Suboptimal Planting Time",
      level: climateMatch.plantingSeasonMatch < 0.4 ? "high" : "medium",
      description: `Planting during this season may stress the tree. Fall or early spring is usually better.`,
    });
  }
  
  if (input.siteConditions.nearRoadSalt && species.saltTolerance < 0.4) {
    risks.push({
      name: "Salt Sensitivity",
      level: species.saltTolerance < 0.2 ? "high" : "medium",
      description: `This species is sensitive to road salt. Consider a barrier or more salt-tolerant alternative.`,
    });
  }
  
  if (input.siteConditions.soggySoil && species.floodTolerance < 0.4) {
    risks.push({
      name: "Poor Drainage Tolerance",
      level: species.floodTolerance < 0.2 ? "high" : "medium",
      description: `This species doesn't tolerate wet feet well. Improve drainage or select a wetland-tolerant species.`,
    });
  }
  
  if (!input.siteConditions.fullSun && species.shadeTolerance < 0.4) {
    risks.push({
      name: "Insufficient Light",
      level: "medium",
      description: `This species prefers full sun. Growth may be reduced in shade.`,
    });
  }
  
  return risks.slice(0, 5);
}

function generateCarePlan(
  species: SpeciesProfile,
  input: SimulationInput,
  climate: ClimateData
): CarePlanItem[] {
  const plan: CarePlanItem[] = [];
  
  plan.push({
    task: "Deep Watering",
    frequency: climate.annualPrecipInches < species.minPrecipInches 
      ? "2-3 times per week during dry spells"
      : "Weekly during first 2 years, then as needed",
    importance: "required",
    description: "Water slowly and deeply to encourage deep root growth. Young trees need consistent moisture.",
  });
  
  plan.push({
    task: "Mulching",
    frequency: "Apply in spring, refresh as needed",
    importance: "required",
    description: "Maintain 2-4 inches of organic mulch in a wide ring around the tree. Keep mulch away from the trunk.",
  });
  
  if (climate.winterMinF < species.minTempF + 10) {
    plan.push({
      task: "Winter Protection",
      frequency: "Late fall each year for first 3-5 years",
      importance: "required",
      description: "Wrap trunk to prevent sunscald, and consider burlap screen for wind protection.",
    });
  }
  
  plan.push({
    task: "Pruning",
    frequency: "Annually in late winter/early spring",
    importance: "recommended",
    description: "Remove dead, damaged, or crossing branches. Establish good structure while young.",
  });
  
  plan.push({
    task: "Pest Monitoring",
    frequency: "Monthly during growing season",
    importance: "recommended",
    description: "Check leaves and bark for signs of insects or disease. Early detection is key.",
  });
  
  if (species.growthRate === "fast") {
    plan.push({
      task: "Staking",
      frequency: "First 1-2 years only",
      importance: "recommended",
      description: "Stake loosely to allow trunk movement. Remove stakes after tree is established.",
    });
  }
  
  plan.push({
    task: "Fertilization",
    frequency: "Once in early spring, if needed",
    importance: "optional",
    description: "Most trees don't need fertilizer if mulched. Soil test before applying.",
  });
  
  return plan;
}

function determineOutcomeStatus(survivalProbability: number, finalHealth: number): OutcomeStatus {
  if (finalHealth <= 0.1 || survivalProbability < 0.2) return "dead";
  if (survivalProbability < 0.4 || finalHealth < 0.4) return "struggling";
  if (survivalProbability < 0.7 || finalHealth < 0.7) return "surviving";
  return "thriving";
}

export function recommendSpecies(
  climate: ClimateData,
  siteConditions: SimulationInput["siteConditions"],
  plantingMonth: number
): SpeciesRecommendation[] {
  const scores: SpeciesRecommendation[] = [];
  
  for (const species of speciesProfiles) {
    const winterHardiness = calculateWinterHardiness(species, climate);
    const summerTolerance = calculateSummerTolerance(species, climate);
    const precipMatch = calculatePrecipitationMatch(species, climate);
    const seasonMatch = calculatePlantingSeasonMatch(species, plantingMonth);
    const siteModifier = calculateSiteModifier(species, siteConditions);
    
    const baseScore = (winterHardiness * 0.3 + summerTolerance * 0.25 + precipMatch * 0.25 + seasonMatch * 0.2);
    const finalScore = baseScore * siteModifier;
    
    const reasons: string[] = [];
    if (winterHardiness >= 0.8) reasons.push("Excellent cold hardiness");
    if (summerTolerance >= 0.8) reasons.push("Handles heat well");
    if (precipMatch >= 0.8) reasons.push("Good precipitation match");
    if (species.droughtTolerance >= 0.6 && climate.annualPrecipInches < 35) reasons.push("Drought tolerant");
    if (species.floodTolerance >= 0.7 && siteConditions.soggySoil) reasons.push("Tolerates wet soil");
    if (species.saltTolerance >= 0.5 && siteConditions.nearRoadSalt) reasons.push("Salt tolerant");
    if (species.shadeTolerance >= 0.6 && !siteConditions.fullSun) reasons.push("Shade tolerant");
    if (seasonMatch >= 0.9) reasons.push("Ideal planting season");
    
    scores.push({
      species,
      score: finalScore,
      reasons: reasons.slice(0, 4),
    });
  }
  
  return scores.sort((a, b) => b.score - a.score).slice(0, 3);
}

export async function runSimulation(input: SimulationInput): Promise<SimulationResult> {
  const species = getSpeciesById(input.speciesId);
  if (!species) {
    throw new Error(`Unknown species: ${input.speciesId}`);
  }
  
  const climate = await fetchClimateData(input.latitude, input.longitude);
  
  const plantingDate = new Date(input.plantingDate);
  const plantingMonth = plantingDate.getMonth() + 1;
  
  const winterHardiness = calculateWinterHardiness(species, climate);
  const summerTolerance = calculateSummerTolerance(species, climate);
  const precipitationMatch = calculatePrecipitationMatch(species, climate);
  const plantingSeasonMatch = calculatePlantingSeasonMatch(species, plantingMonth);
  
  const baseSuitability = (
    winterHardiness * 0.3 +
    summerTolerance * 0.25 +
    precipitationMatch * 0.25 +
    plantingSeasonMatch * 0.2
  );
  
  const siteModifier = calculateSiteModifier(species, input.siteConditions);
  const suitabilityScore = baseSuitability * siteModifier;
  const careMod = getCareModifier(input.careLevel);
  
  const numRuns = 200;
  let survivedRuns = 0;
  const allFinalHealths: number[] = [];
  const allEvents: TimelineEvent[] = [];
  let representativeStates: SimulationState[] = [];
  
  for (let run = 0; run < numRuns; run++) {
    const states = runSingleSimulation(species, climate, input, suitabilityScore, careMod);
    const finalState = states[states.length - 1];
    
    if (finalState.alive) survivedRuns++;
    allFinalHealths.push(finalState.health);
    
    if (run === 0) {
      representativeStates = states;
      for (const state of states) {
        allEvents.push(...state.events);
      }
    }
  }
  
  const survivalProbability = survivedRuns / numRuns;
  
  const sortedHealths = [...allFinalHealths].sort((a, b) => a - b);
  const lowBandIdx = Math.floor(numRuns * 0.1);
  const highBandIdx = Math.floor(numRuns * 0.9);
  const survivalBand = {
    low: Math.max(0, sortedHealths[lowBandIdx]),
    high: Math.min(1, sortedHealths[highBandIdx]),
  };
  
  const avgHealth = allFinalHealths.reduce((a, b) => a + b, 0) / numRuns;
  
  const growthSeries: GrowthDataPoint[] = representativeStates.map((state, month) => ({
    month,
    heightFt: Math.round(state.heightFt * 10) / 10,
    canopyFt: Math.round(state.canopyFt * 10) / 10,
    dbhInches: Math.round(state.dbhInches * 10) / 10,
    survivalProbability: state.alive ? Math.max(0.1, state.health * survivalProbability) : 0,
  }));
  
  const status = determineOutcomeStatus(survivalProbability, avgHealth);
  const topRisks = generateRisks(species, climate, input, {
    winterHardiness,
    summerTolerance,
    precipitationMatch,
    plantingSeasonMatch,
  });
  const carePlan = generateCarePlan(species, input, climate);
  
  return {
    status,
    survivalProbability,
    survivalBand,
    growthSeries,
    timelineEvents: allEvents.slice(0, 50),
    topRisks,
    carePlan,
    suitabilityScore,
    climateMatch: {
      winterHardiness,
      summerTolerance,
      precipitationMatch,
      plantingSeasonMatch,
    },
    speciesName: species.commonName,
    locationName: input.locationName,
    treeName: input.treeName || species.commonName,
    finalHeightFt: growthSeries[growthSeries.length - 1]?.heightFt || 6,
    finalCanopyFt: growthSeries[growthSeries.length - 1]?.canopyFt || 3,
  };
}
