import { RecipeDetails } from '@/types/api.types';
import { apiClient } from '@/services/api-client';

export const recipeApi = {
  async createRecipe(formData: FormData): Promise<RecipeDetails> {
    const { data } = await apiClient.post<RecipeDetails>('/recipes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return data;
  },
};
