import type { Express } from "express";
import { createServer, type Server } from "http";
import { runSimulation, recommendSpecies, getAllSpecies, fetchClimateData } from "./simulation-engine";
import { simulationInputSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/species", (_req, res) => {
    const species = getAllSpecies();
    res.json(species);
  });

  app.post("/api/simulate", async (req, res) => {
    try {
      const parseResult = simulationInputSchema.safeParse(req.body);
      
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid input", 
          details: parseResult.error.errors 
        });
      }
      
      const input = parseResult.data;
      
      if (input.speciesId === "recommend") {
        const climate = await fetchClimateData(input.latitude, input.longitude);
        const plantingDate = new Date(input.plantingDate);
        const plantingMonth = plantingDate.getMonth() + 1;
        
        const recommendations = recommendSpecies(
          climate,
          input.siteConditions,
          plantingMonth
        );
        
        return res.json({
          type: "recommendation",
          recommendations,
        });
      }
      
      const result = await runSimulation(input);
      res.json(result);
    } catch (error) {
      console.error("Simulation error:", error);
      res.status(500).json({ 
        error: "Simulation failed", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  app.post("/api/geocode", async (req, res) => {
    try {
      const { query } = req.body;
      
      if (!query || typeof query !== "string") {
        return res.status(400).json({ error: "Query is required" });
      }
      
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`,
        {
          headers: {
            "User-Agent": "TreeSim Educational App"
          }
        }
      );
      
      const results = await response.json();
      
      const locations = results.map((r: any) => ({
        latitude: parseFloat(r.lat),
        longitude: parseFloat(r.lon),
        displayName: r.display_name,
      }));
      
      res.json(locations);
    } catch (error) {
      console.error("Geocode error:", error);
      res.status(500).json({ error: "Geocoding failed" });
    }
  });

  return httpServer;
}
