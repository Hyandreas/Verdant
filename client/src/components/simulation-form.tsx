import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { LocationPicker } from "./location-picker";
import { SpeciesSelector } from "./species-selector";
import { SpeciesRecommendations } from "./species-recommendations";
import type { SpeciesRecommendation } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { 
  MapPin, 
  TreePine, 
  CalendarIcon, 
  Clock, 
  Sparkles,
  Sun,
  Droplets,
  CarFront,
  Loader2,
  Play
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import type { SimulationInput, CareLevel } from "@shared/schema";

const formSchema = z.object({
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  locationName: z.string().optional(),
  treeName: z.string().optional(),
  plantingDate: z.date(),
  timeHorizonMonths: z.number().min(1).max(360),
  speciesId: z.string().min(1, "Please select a species"),
  careLevel: z.enum(["none", "basic", "ideal"]),
  fullSun: z.boolean(),
  soggySoil: z.boolean(),
  nearRoadSalt: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

const timeHorizonLabels: Record<number, string> = {
  1: "1 month",
  3: "3 months",
  6: "6 months",
  12: "1 year",
  24: "2 years",
  60: "5 years",
  120: "10 years",
  180: "15 years",
  240: "20 years",
  300: "25 years",
  360: "30 years",
};

const timeHorizonValues = [1, 3, 6, 12, 24, 60, 120, 180, 240, 300, 360];

function findClosestTimeHorizon(value: number): number {
  return timeHorizonValues.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  );
}

export function SimulationForm() {
  const [, setLocation] = useLocation();
  const [recommendations, setRecommendations] = useState<SpeciesRecommendation[] | null>(null);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      latitude: null,
      longitude: null,
      locationName: "",
      treeName: "",
      plantingDate: new Date(),
      timeHorizonMonths: 60,
      speciesId: "",
      careLevel: "basic",
      fullSun: true,
      soggySoil: false,
      nearRoadSalt: false,
    },
  });

  const simulateMutation = useMutation({
    mutationFn: async (data: SimulationInput) => {
      const response = await apiRequest("POST", "/api/simulate", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.type === "recommendation" && data.recommendations) {
        setRecommendations(data.recommendations);
      } else {
        sessionStorage.setItem("simulationResult", JSON.stringify(data));
        sessionStorage.setItem("simulationInput", JSON.stringify(form.getValues()));
        setLocation("/results");
      }
    },
  });

  const handleSelectRecommendation = (speciesId: string) => {
    form.setValue("speciesId", speciesId);
    setRecommendations(null);
    
    const values = form.getValues();
    if (values.latitude !== null && values.longitude !== null) {
      const input: SimulationInput = {
        latitude: values.latitude,
        longitude: values.longitude,
        locationName: values.locationName,
        treeName: values.treeName || undefined,
        plantingDate: values.plantingDate.toISOString().split("T")[0],
        timeHorizonMonths: values.timeHorizonMonths,
        speciesId: speciesId,
        careLevel: values.careLevel as CareLevel,
        siteConditions: {
          fullSun: values.fullSun,
          soggySoil: values.soggySoil,
          nearRoadSalt: values.nearRoadSalt,
        },
      };
      simulateMutation.mutate(input);
    }
  };

  const onSubmit = (values: FormValues) => {
    if (values.latitude === null || values.longitude === null) {
      form.setError("latitude", { message: "Please select a location on the map" });
      return;
    }

    const input: SimulationInput = {
      latitude: values.latitude,
      longitude: values.longitude,
      locationName: values.locationName,
      treeName: values.treeName || undefined,
      plantingDate: values.plantingDate.toISOString().split("T")[0],
      timeHorizonMonths: values.timeHorizonMonths,
      speciesId: values.speciesId,
      careLevel: values.careLevel as CareLevel,
      siteConditions: {
        fullSun: values.fullSun,
        soggySoil: values.soggySoil,
        nearRoadSalt: values.nearRoadSalt,
      },
    };

    simulateMutation.mutate(input);
  };

  const handleLocationChange = (lat: number, lng: number, name: string) => {
    form.setValue("latitude", lat);
    form.setValue("longitude", lng);
    form.setValue("locationName", name);
    form.clearErrors("latitude");
  };

  const currentTimeHorizon = form.watch("timeHorizonMonths");
  const sliderIndex = timeHorizonValues.indexOf(findClosestTimeHorizon(currentTimeHorizon));

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Location
            </CardTitle>
            <CardDescription>
              Where will you plant your tree? Click on the map or search for a location.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="latitude"
              render={() => (
                <FormItem>
                  <FormControl>
                    <LocationPicker
                      latitude={form.watch("latitude")}
                      longitude={form.watch("longitude")}
                      locationName={form.watch("locationName") || ""}
                      onLocationChange={handleLocationChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TreePine className="h-5 w-5 text-primary" />
              Tree Species
            </CardTitle>
            <CardDescription>
              Choose a species or let us recommend the best options for your location.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="treeName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    Name Your Tree (Optional)
                  </FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      placeholder="e.g., Oakley, Maple Jr., Groot..."
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      data-testid="input-tree-name"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Give your tree a name to follow their journey!
                  </FormDescription>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="speciesId"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <SpeciesSelector value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                Planting Date
              </CardTitle>
              <CardDescription>
                When do you plan to plant the tree?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="plantingDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                            data-testid="button-planting-date"
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Time Horizon
              </CardTitle>
              <CardDescription>
                How far into the future should we simulate?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="timeHorizonMonths"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex justify-between items-center mb-2">
                      <FormLabel className="text-sm">Simulation Period</FormLabel>
                      <span className="text-lg font-semibold text-primary">
                        {timeHorizonLabels[findClosestTimeHorizon(field.value)]}
                      </span>
                    </div>
                    <FormControl>
                      <Slider
                        value={[sliderIndex]}
                        onValueChange={([idx]) => field.onChange(timeHorizonValues[idx])}
                        max={timeHorizonValues.length - 1}
                        step={1}
                        className="w-full"
                        data-testid="slider-time-horizon"
                      />
                    </FormControl>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>1 month</span>
                      <span>30 years</span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Care Level
            </CardTitle>
            <CardDescription>
              How much care will you provide to the tree?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="careLevel"
              render={({ field }) => (
                <FormItem>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger data-testid="select-care-level" className="w-full">
                        <SelectValue placeholder="Select care level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none" data-testid="option-care-none">
                        <div className="flex flex-col items-start">
                          <span className="font-medium">No Care</span>
                          <span className="text-xs text-muted-foreground">Plant and leave it alone</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="basic" data-testid="option-care-basic">
                        <div className="flex flex-col items-start">
                          <span className="font-medium">Basic Care</span>
                          <span className="text-xs text-muted-foreground">Occasional watering, minimal maintenance</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="ideal" data-testid="option-care-ideal">
                        <div className="flex flex-col items-start">
                          <span className="font-medium">Ideal Care</span>
                          <span className="text-xs text-muted-foreground">Regular watering, mulching, pruning, pest monitoring</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Site Conditions
            </CardTitle>
            <CardDescription>
              Optional: Tell us more about your planting site.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="fullSun"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-md border p-4">
                  <div className="flex items-center gap-3">
                    <Sun className="h-5 w-5 text-amber-500" />
                    <div>
                      <FormLabel className="text-base">Full Sun</FormLabel>
                      <FormDescription>
                        6+ hours of direct sunlight daily
                      </FormDescription>
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      data-testid="switch-full-sun"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="soggySoil"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-md border p-4">
                  <div className="flex items-center gap-3">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    <div>
                      <FormLabel className="text-base">Soggy Soil</FormLabel>
                      <FormDescription>
                        Poor drainage, frequently wet soil
                      </FormDescription>
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      data-testid="switch-soggy-soil"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nearRoadSalt"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-md border p-4">
                  <div className="flex items-center gap-3">
                    <CarFront className="h-5 w-5 text-gray-500" />
                    <div>
                      <FormLabel className="text-base">Near Road Salt</FormLabel>
                      <FormDescription>
                        Close to roads that are salted in winter
                      </FormDescription>
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      data-testid="switch-road-salt"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {simulateMutation.isError && (
          <Card className="border-destructive bg-destructive/10">
            <CardContent className="pt-6">
              <p className="text-destructive text-sm">
                Failed to run simulation. Please check your inputs and try again.
              </p>
            </CardContent>
          </Card>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={simulateMutation.isPending}
          data-testid="button-simulate"
        >
          {simulateMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Running Simulation...
            </>
          ) : (
            <>
              <Play className="mr-2 h-5 w-5" />
              Simulate Tree Growth
            </>
          )}
        </Button>
      </form>

      {recommendations && (
        <SpeciesRecommendations
          recommendations={recommendations}
          onSelect={handleSelectRecommendation}
          onClose={() => setRecommendations(null)}
        />
      )}
    </Form>
  );
}
