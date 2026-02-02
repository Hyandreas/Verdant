import { z } from "zod";

export const careLevel = z.enum(["none", "basic", "ideal"]);
export type CareLevel = z.infer<typeof careLevel>;

export const outcomeStatus = z.enum(["thriving", "surviving", "struggling", "dead"]);
export type OutcomeStatus = z.infer<typeof outcomeStatus>;

export const siteConditionsSchema = z.object({
  fullSun: z.boolean().default(true),
  soggySoil: z.boolean().default(false),
  nearRoadSalt: z.boolean().default(false),
});
export type SiteConditions = z.infer<typeof siteConditionsSchema>;

export const simulationInputSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  locationName: z.string().optional(),
  treeName: z.string().optional(),
  plantingDate: z.string(),
  timeHorizonMonths: z.number().min(1).max(360),
  speciesId: z.string(),
  careLevel: careLevel,
  siteConditions: siteConditionsSchema,
});
export type SimulationInput = z.infer<typeof simulationInputSchema>;

export const growthDataPointSchema = z.object({
  month: z.number(),
  heightFt: z.number(),
  canopyFt: z.number(),
  dbhInches: z.number(),
  survivalProbability: z.number(),
});
export type GrowthDataPoint = z.infer<typeof growthDataPointSchema>;

export const timelineEventSchema = z.object({
  month: z.number(),
  type: z.string(),
  severity: z.enum(["low", "medium", "high"]),
  description: z.string(),
  event: z.string().optional(),
  survived: z.boolean().optional(),
  damagePercent: z.number().optional(),
});
export type TimelineEvent = z.infer<typeof timelineEventSchema>;

export const riskSchema = z.object({
  name: z.string(),
  level: z.enum(["low", "medium", "high"]),
  description: z.string(),
});
export type Risk = z.infer<typeof riskSchema>;

export const carePlanItemSchema = z.object({
  task: z.string(),
  frequency: z.string(),
  importance: z.enum(["required", "recommended", "optional"]),
  description: z.string(),
});
export type CarePlanItem = z.infer<typeof carePlanItemSchema>;

export const simulationResultSchema = z.object({
  status: outcomeStatus,
  survivalProbability: z.number().min(0).max(1),
  survivalBand: z.object({
    low: z.number(),
    high: z.number(),
  }),
  growthSeries: z.array(growthDataPointSchema),
  timelineEvents: z.array(timelineEventSchema),
  topRisks: z.array(riskSchema),
  carePlan: z.array(carePlanItemSchema),
  suitabilityScore: z.number().min(0).max(1),
  climateMatch: z.object({
    winterHardiness: z.number(),
    summerTolerance: z.number(),
    precipitationMatch: z.number(),
    plantingSeasonMatch: z.number(),
  }),
  speciesName: z.string(),
  locationName: z.string().optional(),
  treeName: z.string().optional(),
  finalHeightFt: z.number().optional(),
  finalCanopyFt: z.number().optional(),
});
export type SimulationResult = z.infer<typeof simulationResultSchema>;

export const speciesProfileSchema = z.object({
  id: z.string(),
  commonName: z.string(),
  scientificName: z.string(),
  minTempF: z.number(),
  maxTempF: z.number(),
  minPrecipInches: z.number(),
  maxPrecipInches: z.number(),
  droughtTolerance: z.number().min(0).max(1),
  floodTolerance: z.number().min(0).max(1),
  saltTolerance: z.number().min(0).max(1),
  shadeTolerance: z.number().min(0).max(1),
  maxHeightFt: z.number(),
  maxCanopyFt: z.number(),
  maxDbhInches: z.number(),
  growthRate: z.enum(["slow", "medium", "fast"]),
  recommendedPlantingMonths: z.array(z.number()),
  nativeRegions: z.array(z.string()),
  description: z.string(),
});
export type SpeciesProfile = z.infer<typeof speciesProfileSchema>;

export const climateDataSchema = z.object({
  winterMinF: z.number(),
  summerMaxF: z.number(),
  annualPrecipInches: z.number(),
  avgMonthlyTemps: z.array(z.number()),
  avgMonthlyPrecip: z.array(z.number()),
});
export type ClimateData = z.infer<typeof climateDataSchema>;

export const geocodeResultSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  displayName: z.string(),
});
export type GeocodeResult = z.infer<typeof geocodeResultSchema>;

export const speciesRecommendationSchema = z.object({
  species: speciesProfileSchema,
  score: z.number(),
  reasons: z.array(z.string()),
});
export type SpeciesRecommendation = z.infer<typeof speciesRecommendationSchema>;
