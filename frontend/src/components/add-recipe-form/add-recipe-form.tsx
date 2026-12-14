import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import { recipeApi } from '@/services/recipe.api';
import { extractApiErrorMessage } from '@/utils/error-message';
import type { IngredientItem } from '@/types/api.types';
import type { SelectOption } from '@/components/custom-select/custom-select';
import {
  PhotoField,
  TextField,
  TextareaField,
  SelectField,
  TimeCounter,
  IngredientsSection,
  FormActions,
} from '@/components/add-recipe-form/fields';
import {
  AddRecipeFormValues,
  addRecipeInitialValues,
  addRecipeSchema,
} from '@/components/add-recipe-form/add-recipe-form.schema';
import { DESCRIPTION_MAX, INSTRUCTIONS_MAX } from '@/components/add-recipe-form/add-recipe-form.constants';
import { buildRecipeFormData } from '@/components/add-recipe-form/add-recipe-form.utils';
import { clearRecipeDraft, loadRecipeDraft } from '@/components/add-recipe-form/recipe-draft';
import { RecipeDraftSync } from '@/components/add-recipe-form/recipe-draft-sync';
import css from './add-recipe-form.module.css';

interface AddRecipeFormProps {
  categoryOptions: SelectOption[];
  areaOptions: SelectOption[];
  ingredientOptions: SelectOption[];
  ingredientDetails: IngredientItem[];
}

export default function AddRecipeForm({
                                        categoryOptions,
                                        areaOptions,
                                        ingredientOptions,
                                        ingredientDetails,
                                      }: AddRecipeFormProps) {
  const navigate = useNavigate();
  const [draft] = useState(loadRecipeDraft);
  const initialValues = draft ?? addRecipeInitialValues;
  const restored = Boolean(draft);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    if (!restored) return;

    toast.success('Draft restored', { id: 'recipe-draft-restored' });
  }, [restored]);

  const ingredientById = useMemo(
    () => new Map(ingredientDetails.map((ingredient) => [ingredient.id, ingredient])),
    [ingredientDetails],
  );

  const handleSubmit = async (values: AddRecipeFormValues) => {
    try {
      const recipe = await recipeApi.createRecipe(buildRecipeFormData(values));

      clearRecipeDraft();
      toast.success('Recipe published');
      navigate(`/recipe/${recipe.id}`);
    } catch (error) {
      toast.error(extractApiErrorMessage(error, 'Failed to publish recipe'));
    }
  };

  return (
    <Formik<AddRecipeFormValues>
      initialValues={initialValues}
      validationSchema={addRecipeSchema}
      onSubmit={handleSubmit}
      onReset={() => {
        clearRecipeDraft();
        setResetSignal((value) => value + 1);
      }}
    >
      <Form className={css.form} noValidate>
        <RecipeDraftSync
          categoryOptions={categoryOptions}
          areaOptions={areaOptions}
          ingredientOptions={ingredientOptions}
        />
        <PhotoField resetSignal={resetSignal} />

        <div className={css.formBody}>
          <div className={css.fields}>
            <div className={css.nameFields}>
              <TextField
                name="title"
                label="Name"
                variant="plain"
                placeholder="The name of the recipe"
              />
              <TextareaField
                name="description"
                label="Short description"
                hideLabel
                rows={1}
                maxLength={DESCRIPTION_MAX}
                placeholder="Enter a description of the dish"
              />
            </div>

            <div className={css.attributes}>
              <SelectField
                className={css.category}
                name="categoryId"
                label="Category"
                options={categoryOptions}
                placeholder="Select a category"
              />

              <TimeCounter className={css.time} />

              <SelectField
                className={css.area}
                name="areaId"
                label="Area"
                options={areaOptions}
                placeholder="Area"
              />

              <IngredientsSection
                options={ingredientOptions}
                details={ingredientById}
                resetSignal={resetSignal}
              />
            </div>
          </div>

          <TextareaField
            name="instructions"
            label="Recipe preparation"
            placeholder="Enter a recipe"
            rows={1}
            maxLength={INSTRUCTIONS_MAX}
          />
        </div>

        <div className={css.formActions}>
          <FormActions />
        </div>
      </Form>
    </Formik>
  );
}
