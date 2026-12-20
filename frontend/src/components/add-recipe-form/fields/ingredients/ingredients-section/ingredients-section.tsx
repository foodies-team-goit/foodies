import type { SelectOption } from '@/components/custom-select/custom-select';
import type { IngredientItem } from '@/types/api.types';
import { IngredientEditor } from '@/components/add-recipe-form/fields/ingredients/ingredient-editor';
import { IngredientList } from '@/components/add-recipe-form/fields/ingredients/ingredient-list';

interface IngredientsSectionProps {
  options: SelectOption[];
  details: Map<string, IngredientItem>;
  resetSignal: number;
}

export function IngredientsSection({ options, details, resetSignal }: IngredientsSectionProps) {
  return (
    <>
      <IngredientEditor options={options} resetSignal={resetSignal} />
      <IngredientList details={details} />
    </>
  );
}
