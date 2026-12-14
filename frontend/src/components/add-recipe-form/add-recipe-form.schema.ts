import * as yup from 'yup';
import {
  DEFAULT_TIME,
  DESCRIPTION_MAX,
  IMAGE_TYPES,
  INGREDIENTS_MAX,
  INGREDIENTS_MIN,
  INSTRUCTIONS_MAX,
  MAX_IMAGE_SIZE,
  MEASURE_MAX,
  TIME_MAX,
  TIME_MIN,
  TITLE_MAX,
} from '@/components/add-recipe-form/add-recipe-form.constants';

export interface RecipeIngredientValue {
  ingredientId: string;
  measure: string;
}

export interface AddRecipeFormValues {
  thumb: File | null;
  title: string;
  description: string;
  categoryId: string;
  areaId: string;
  time: number;
  ingredients: RecipeIngredientValue[];
  instructions: string;
}

export const addRecipeInitialValues: AddRecipeFormValues = {
  thumb: null,
  title: '',
  description: '',
  categoryId: '',
  areaId: '',
  time: DEFAULT_TIME,
  ingredients: [],
  instructions: '',
};

export const addRecipeSchema = yup.object({
  thumb: yup
    .mixed<File>()
    .required('Photo is required')
    .test('fileType', 'Only JPEG, PNG or WebP', (file) =>
      file ? IMAGE_TYPES.includes(file.type as (typeof IMAGE_TYPES)[number]) : true,
    )
    .test('fileSize', 'Max file size is 5 MB', (file) =>
      file ? file.size <= MAX_IMAGE_SIZE : true,
    ),

  title: yup
    .string()
    .trim()
    .required('Title is required')
    .max(TITLE_MAX, `Title must be at most ${TITLE_MAX} characters`),

  description: yup
    .string()
    .trim()
    .required('Description is required')
    .max(DESCRIPTION_MAX, `Description must be at most ${DESCRIPTION_MAX} characters`),

  categoryId: yup.string().required('Category is required'),
  areaId: yup.string().required('Area is required'),

  time: yup
    .number()
    .typeError('Cooking time must be a number')
    .integer('Cooking time must be an integer')
    .min(TIME_MIN, `Minimum cooking time is ${TIME_MIN} minute`)
    .max(TIME_MAX, `Maximum cooking time is ${TIME_MAX} minutes`)
    .required('Cooking time is required'),

  ingredients: yup
    .array()
    .of(
      yup.object({
        ingredientId: yup.string().required('Ingredient is required'),
        measure: yup
          .string()
          .trim()
          .required('Measure is required')
          .max(MEASURE_MAX, `Measure must be at most ${MEASURE_MAX} characters`),
      }),
    )
    .min(INGREDIENTS_MIN, 'Add at least one ingredient')
    .max(INGREDIENTS_MAX, `At most ${INGREDIENTS_MAX} ingredients`)
    .test(
      'unique',
      'Ingredients must be unique',
      (items: RecipeIngredientValue[] | undefined) =>
        !items || new Set(items.map((item) => item.ingredientId)).size === items.length,
    ),

  instructions: yup
    .string()
    .trim()
    .required('Instructions are required')
    .max(INSTRUCTIONS_MAX, `Instructions must be at most ${INSTRUCTIONS_MAX} characters`),
});
