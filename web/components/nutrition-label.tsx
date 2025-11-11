"use client";

/**
 * FDA Nutrition Facts Label Component
 *
 * Neobrutalist-styled nutrition label displaying FDA-compliant information.
 * Rendered as generative UI in chat messages.
 */

interface Nutrient {
  amount: string;
  daily_value_percent?: number | null;
}

interface ServingInfo {
  size: string;
  metric?: string | null;
  servings_per_container?: number | null;
}

interface NutritionFacts {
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

interface NutritionLabelProps {
  nutritionFacts: NutritionFacts;
}

export function NutritionLabel({ nutritionFacts }: NutritionLabelProps) {
  const { serving_info, calories } = nutritionFacts;

  return (
    <div className="card-neobrutalism bg-white max-w-md mx-auto text-black">
      <div className="border-b-[8px] border-black pb-2 mb-2">
        <h2 className="text-4xl font-black">Nutrition Facts</h2>
      </div>

      {/* Serving Information */}
      <div className="border-b-[2px] border-black pb-2 mb-2">
        <p className="text-sm">
          {serving_info.servings_per_container && (
            <span>{serving_info.servings_per_container} servings per container</span>
          )}
        </p>
        <p className="text-sm font-bold">
          Serving size <span className="float-right">{serving_info.size}</span>
        </p>
        {serving_info.metric && (
          <p className="text-xs text-gray-600">({serving_info.metric})</p>
        )}
      </div>

      {/* Calories */}
      <div className="border-b-[8px] border-black pb-2 mb-2">
        <p className="text-sm font-bold">
          Amount per serving
        </p>
        <p className="text-4xl font-black">
          Calories <span className="float-right">{calories}</span>
        </p>
      </div>

      {/* Daily Value Header */}
      <div className="border-b-[2px] border-black pb-1 mb-2">
        <p className="text-sm font-bold text-right">% Daily Value*</p>
      </div>

      {/* Nutrients */}
      <div className="space-y-1 text-sm">
        <NutrientRow
          label="Total Fat"
          amount={nutritionFacts.total_fat.amount}
          dailyValue={nutritionFacts.total_fat.daily_value_percent}
          bold
        />
        <NutrientRow
          label="Saturated Fat"
          amount={nutritionFacts.saturated_fat.amount}
          dailyValue={nutritionFacts.saturated_fat.daily_value_percent}
          indent
        />
        <NutrientRow
          label="Trans Fat"
          amount={nutritionFacts.trans_fat}
          indent
        />
        <NutrientRow
          label="Cholesterol"
          amount={nutritionFacts.cholesterol.amount}
          dailyValue={nutritionFacts.cholesterol.daily_value_percent}
          bold
        />
        <NutrientRow
          label="Sodium"
          amount={nutritionFacts.sodium.amount}
          dailyValue={nutritionFacts.sodium.daily_value_percent}
          bold
        />
        <NutrientRow
          label="Total Carbohydrate"
          amount={nutritionFacts.total_carbohydrates.amount}
          dailyValue={nutritionFacts.total_carbohydrates.daily_value_percent}
          bold
        />
        <NutrientRow
          label="Dietary Fiber"
          amount={nutritionFacts.dietary_fiber.amount}
          dailyValue={nutritionFacts.dietary_fiber.daily_value_percent}
          indent
        />
        <NutrientRow
          label="Total Sugars"
          amount={nutritionFacts.total_sugars}
          indent
        />
        <NutrientRow
          label="Added Sugars"
          amount={nutritionFacts.added_sugars.amount}
          dailyValue={nutritionFacts.added_sugars.daily_value_percent}
          indent2
        />
        <NutrientRow
          label="Protein"
          amount={nutritionFacts.protein}
          bold
        />
      </div>

      {/* Bottom Border */}
      <div className="border-t-[8px] border-black mt-3 pt-3 space-y-1 text-sm">
        <NutrientRow
          label="Vitamin D"
          amount={nutritionFacts.vitamin_d.amount}
          dailyValue={nutritionFacts.vitamin_d.daily_value_percent}
        />
        <NutrientRow
          label="Calcium"
          amount={nutritionFacts.calcium.amount}
          dailyValue={nutritionFacts.calcium.daily_value_percent}
        />
        <NutrientRow
          label="Iron"
          amount={nutritionFacts.iron.amount}
          dailyValue={nutritionFacts.iron.daily_value_percent}
        />
        <NutrientRow
          label="Potassium"
          amount={nutritionFacts.potassium.amount}
          dailyValue={nutritionFacts.potassium.daily_value_percent}
        />
      </div>

      {/* Footer */}
      <div className="border-t-[2px] border-black mt-3 pt-2">
        <p className="text-xs">
          * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.
        </p>
      </div>

      {/* Food Description */}
      {nutritionFacts.food_description && (
        <div className="mt-4 p-3 bg-gray-100 border-[3px] border-black" style={{ boxShadow: "3px 3px 0px black" }}>
          <p className="text-sm font-bold mb-1">About this food:</p>
          <p className="text-sm">{nutritionFacts.food_description}</p>
        </div>
      )}
    </div>
  );
}

interface NutrientRowProps {
  label: string;
  amount: string;
  dailyValue?: number | null;
  bold?: boolean;
  indent?: boolean;
  indent2?: boolean;
}

function NutrientRow({ label, amount, dailyValue, bold, indent, indent2 }: NutrientRowProps) {
  const paddingLeft = indent2 ? "pl-8" : indent ? "pl-4" : "";
  const fontWeight = bold ? "font-bold" : "";

  return (
    <div className={`flex justify-between border-t border-gray-300 py-1 ${paddingLeft} ${fontWeight}`}>
      <span>
        {label} {amount}
      </span>
      {dailyValue !== undefined && dailyValue !== null && (
        <span className="font-bold">{dailyValue}%</span>
      )}
    </div>
  );
}
