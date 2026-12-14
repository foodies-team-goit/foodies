import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';

export function buildRecipeFormData(values: AddRecipeFormValues): FormData {
  const formData = new FormData();

  if (values.thumb) {
    formData.append('thumb', values.thumb);
  }

  formData.append('title', values.title);
  formData.append('description', values.description);
  formData.append('instructions', values.instructions);
  formData.append('categoryId', values.categoryId);
  formData.append('areaId', values.areaId);
  formData.append('time', String(values.time));
  formData.append('ingredients', JSON.stringify(values.ingredients));

  return formData;
}
