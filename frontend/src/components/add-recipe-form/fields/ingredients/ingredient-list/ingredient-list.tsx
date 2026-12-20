import { useFormikContext } from 'formik';
import type { IngredientItem } from '@/types/api.types';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import { IngredientCard } from '@/components/add-recipe-form/fields/ingredients/ingredient-card';
import css from './ingredient-list.module.css';

interface IngredientListProps {
  details: Map<string, IngredientItem>;
}

export function IngredientList({ details }: IngredientListProps) {
  const { values, setFieldValue } = useFormikContext<AddRecipeFormValues>();

  if (values.ingredients.length === 0) {
    return null;
  }

  const handleRemove = (ingredientId: string) => {
    void setFieldValue(
      'ingredients',
      values.ingredients.filter((item) => item.ingredientId !== ingredientId),
    );
  };

  return (
    <ul className={css.list}>
      {values.ingredients.map((item) => (
        <IngredientCard
          key={item.ingredientId}
          ingredient={details.get(item.ingredientId)}
          measure={item.measure}
          onRemove={() => handleRemove(item.ingredientId)}
        />
      ))}
    </ul>
  );
}
