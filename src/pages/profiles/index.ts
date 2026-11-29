import type { ComponentType } from "react";
import type { Profile } from "@/data/profiles";
import TradingPage from "./trading";
import NutritionPage from "./nutrition";
import MusicPage from "./music";
import BarberPage from "./barber";
import DesignPage from "./design";

export const profilePages: Record<string, ComponentType<{ profile: Profile }>> = {
  trading: TradingPage,
  nutrition: NutritionPage,
  music: MusicPage,
  barber: BarberPage,
  design: DesignPage,
};
