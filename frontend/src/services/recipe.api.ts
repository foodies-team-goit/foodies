import { RecipeDetail } from '../types/api.types';
import { apiClient } from './api-client';

export const recipeApi = {
  async createRecipe(formData: FormData): Promise<RecipeDetail> {
    const { data } = await apiClient.post<RecipeDetail>('/recipes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return data;
  },
};
