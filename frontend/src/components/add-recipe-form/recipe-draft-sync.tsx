import { useEffect, useRef } from 'react';
import { useFormikContext } from 'formik';
import type { AddRecipeFormValues } from './add-recipe-form.schema';
import {
  DRAFT_SAVE_DELAY_MS,
  clearRecipeDraft,
  isEmptyRecipeDraft,
  saveRecipeDraft,
} from './recipe-draft';

export function RecipeDraftSync() {
  const { values, isSubmitting } = useFormikContext<AddRecipeFormValues>();

  const valuesRef = useRef(values);
  const isSubmittingRef = useRef(isSubmitting);

  valuesRef.current = values;
  isSubmittingRef.current = isSubmitting;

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
