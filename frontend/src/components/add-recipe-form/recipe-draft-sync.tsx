import { useEffect, useRef } from 'react';
import { useFormikContext } from 'formik';
import type { SelectOption } from '@/components/custom-select/custom-select';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import {
  DRAFT_SAVE_DELAY_MS,
  clearRecipeDraft,
  isEmptyRecipeDraft,
  saveRecipeDraft,
} from '@/components/add-recipe-form/recipe-draft';

interface RecipeDraftSyncProps {
  categoryOptions: SelectOption[];
  areaOptions: SelectOption[];
  ingredientOptions: SelectOption[];
}

export function RecipeDraftSync({
  categoryOptions,
  areaOptions,
  ingredientOptions,
}: RecipeDraftSyncProps) {
  const { values, isSubmitting, setFieldValue } =
    useFormikContext<AddRecipeFormValues>();

  const valuesRef = useRef(values);
  const isSubmittingRef = useRef(isSubmitting);

  valuesRef.current = values;
  isSubmittingRef.current = isSubmitting;

  useEffect(() => {
    if (!categoryOptions.length || !values.categoryId) return;

    if (!categoryOptions.some((option) => option.value === values.categoryId)) {
      void setFieldValue('categoryId', '');
    }
  }, [categoryOptions, setFieldValue, values.categoryId]);

  useEffect(() => {
    if (!areaOptions.length || !values.areaId) return;

    if (!areaOptions.some((option) => option.value === values.areaId)) {
      void setFieldValue('areaId', '');
    }
  }, [areaOptions, setFieldValue, values.areaId]);

  useEffect(() => {
    if (!ingredientOptions.length || values.ingredients.length === 0) return;

    const validIds = new Set(ingredientOptions.map((option) => option.value));
    const nextIngredients = values.ingredients.filter((item) =>
      validIds.has(item.ingredientId),
    );

    if (nextIngredients.length !== values.ingredients.length) {
      void setFieldValue('ingredients', nextIngredients);
    }
  }, [ingredientOptions, setFieldValue, values.ingredients]);

  useEffect(() => {
    if (isSubmitting) return;

    if (isEmptyRecipeDraft(values)) {
      clearRecipeDraft();
      return;
    }

    const timeoutId = window.setTimeout(
      () => saveRecipeDraft(valuesRef.current),
      DRAFT_SAVE_DELAY_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, [values, isSubmitting]);

  useEffect(() => {
    const flush = () => {
      if (isSubmittingRef.current) return;
      if (isEmptyRecipeDraft(valuesRef.current)) return;

      saveRecipeDraft(valuesRef.current);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') flush();
    };

    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return null;
}
