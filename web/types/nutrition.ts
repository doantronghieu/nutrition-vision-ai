/**
 * TypeScript types matching backend Pydantic models
 */

export interface ServingInfo {
  size: string;
  metric?: string | null;
  servings_per_container?: number | null;
}

export interface Nutrient {
  amount: string;
  daily_value_percent?: number | null;
}

export interface NutritionFacts {
  serving_info: ServingInfo;
  calories: number;
  total_fat: Nutrient;
  saturated_fat: Nutrient;
  trans_fat: string;
  cholesterol: Nutrient;
  sodium: Nutrient;
  total_carbohydrates: Nutrient;
  dietary_fiber: Nutrient;
  total_sugars: string;
  added_sugars: Nutrient;
  protein: string;
  vitamin_d: Nutrient;
  calcium: Nutrient;
  iron: Nutrient;
  potassium: Nutrient;
  food_description: string;
}
