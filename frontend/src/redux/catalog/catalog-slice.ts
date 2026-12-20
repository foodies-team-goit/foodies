import { createSlice } from '@reduxjs/toolkit';
import { AreaItem, CategoryItem, IngredientItem, TestimonialItem } from '@/types/api.types';
import {
  fetchAreas,
  fetchCategories,
  fetchIngredients,
  fetchTestimonials,
} from '@/redux/catalog/catalog-operations';

export interface CatalogState {
  categories: CategoryItem[];
  areas: AreaItem[];
  ingredients: IngredientItem[];
  testimonials: TestimonialItem[];
  isLoading: boolean;
  isTestimonialsLoading: boolean;
  error: string | null;
}

const initialState: CatalogState = {
  categories: [],
  areas: [],
  ingredients: [],
  testimonials: [],
  isLoading: false,
  isTestimonialsLoading: false,
  error: null,
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Failed to load categories';
      })
      .addCase(fetchAreas.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchAreas.fulfilled, (state, action) => {
        state.areas = action.payload;
      })
      .addCase(fetchAreas.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to load areas';
      })
      .addCase(fetchIngredients.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.ingredients = action.payload;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to load ingredients';
      })
      .addCase(fetchTestimonials.pending, (state) => {
        state.isTestimonialsLoading = true;
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.isTestimonialsLoading = false;
        state.testimonials = action.payload;
      })
      .addCase(fetchTestimonials.rejected, (state) => {
        state.isTestimonialsLoading = false;
      });
  },
});

export const catalogReducer = catalogSlice.reducer;
