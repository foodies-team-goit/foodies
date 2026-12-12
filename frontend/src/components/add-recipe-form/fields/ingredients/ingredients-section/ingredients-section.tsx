import type { SelectOption } from '../../../../custom-select/custom-select';
import type { IngredientItem } from '../../../../../types/api.types';
import { IngredientEditor } from '../ingredient-editor';
import { IngredientList } from '../ingredient-list';
import css from './ingredients-section.module.css';

interface IngredientsSectionProps {
  options: SelectOption[];
  details: Map<string, IngredientItem>;
  resetSignal: number;
}

export function IngredientsSection({ options, details, resetSignal }: IngredientsSectionProps) {
  return (
    <fieldset className={css.section}>
      <legend className={css.title}>Ingredients</legend>
      <IngredientEditor options={options} resetSignal={resetSignal} />
      <IngredientList details={details} />
    </fieldset>
  );
}
