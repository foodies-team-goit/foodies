import {
  addRecipeInitialValues,
  type AddRecipeFormValues,
  type RecipeIngredientValue,
} from '@/components/add-recipe-form/add-recipe-form.schema';

export const RECIPE_DRAFT_KEY = 'foodies:add-recipe-draft';
export const DRAFT_SAVE_DELAY_MS = 400;

const DRAFT_VERSION = 1;
const DRAFT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface StoredRecipeDraft {
  version: number;
  savedAt: number;
  values: unknown;
}

function removeStoredDraft(): void {
  try {
    window.localStorage.removeItem(RECIPE_DRAFT_KEY);
  } catch {
    // localStorage may be unavailable (private mode, quota, restricted storage).
  }
}

function sanitizeIngredients(value: unknown): RecipeIngredientValue[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];

    const { ingredientId, measure } = item as Record<string, unknown>;

    if (typeof ingredientId !== 'string' || !ingredientId) return [];
    if (typeof measure !== 'string') return [];

    return [{ ingredientId, measure }];
  });
}

function normalizeRecipeDraft(value: unknown): AddRecipeFormValues | null {
  if (!value || typeof value !== 'object') return null;

  const raw = value as Record<string, unknown>;
  const values: AddRecipeFormValues = { ...addRecipeInitialValues, thumb: null };

  if (typeof raw.title === 'string') values.title = raw.title;
  if (typeof raw.description === 'string') values.description = raw.description;
  if (typeof raw.categoryId === 'string') values.categoryId = raw.categoryId;
  if (typeof raw.areaId === 'string') values.areaId = raw.areaId;
  if (typeof raw.time === 'number' && Number.isFinite(raw.time)) values.time = raw.time;
  if (Array.isArray(raw.ingredients)) {
    values.ingredients = sanitizeIngredients(raw.ingredients);
  }
  if (typeof raw.instructions === 'string') values.instructions = raw.instructions;

  return values;
}

export function loadRecipeDraft(): AddRecipeFormValues | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(RECIPE_DRAFT_KEY);
    if (!raw) return null;

    const draft = JSON.parse(raw) as StoredRecipeDraft;
    const isExpired =
      typeof draft.savedAt !== 'number' || Date.now() - draft.savedAt > DRAFT_TTL_MS;

    if (draft.version !== DRAFT_VERSION || isExpired) {
      removeStoredDraft();
      return null;
    }

    const values = normalizeRecipeDraft(draft.values);
    if (!values || isEmptyRecipeDraft(values)) {
      removeStoredDraft();
      return null;
    }

    return values;
  } catch {
    removeStoredDraft();
    return null;
  }
}

export function saveRecipeDraft(values: AddRecipeFormValues): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(
      RECIPE_DRAFT_KEY,
      JSON.stringify({
        version: DRAFT_VERSION,
        savedAt: Date.now(),
        values: { ...values, thumb: null },
      } satisfies StoredRecipeDraft),
    );
  } catch {
    // Quota exceeded or storage disabled: keep the form working without a draft.
  }
}

export function clearRecipeDraft(): void {
  if (typeof window === 'undefined') return;
  removeStoredDraft();
}

export function isEmptyRecipeDraft(values: AddRecipeFormValues): boolean {
  return (
    values.title.trim() === addRecipeInitialValues.title &&
    values.description.trim() === addRecipeInitialValues.description &&
    values.categoryId === addRecipeInitialValues.categoryId &&
    values.areaId === addRecipeInitialValues.areaId &&
    values.time === addRecipeInitialValues.time &&
    values.ingredients.length === addRecipeInitialValues.ingredients.length &&
    values.instructions.trim() === addRecipeInitialValues.instructions
  );
}
