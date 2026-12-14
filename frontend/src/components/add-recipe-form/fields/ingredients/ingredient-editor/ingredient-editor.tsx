import { useEffect, useId, useState } from 'react';
import { useFormikContext } from 'formik';
import clsx from 'clsx';
import CustomSelect, { type SelectOption } from '@/components/custom-select/custom-select';
import { Icon } from '@/components/icon/icon';
import { MEASURE_MAX } from '@/components/add-recipe-form/add-recipe-form.constants';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import fieldStyles from '../../shared/field.module.css';
import buttonStyles from '../../shared/button.module.css';
import css from './ingredient-editor.module.css';

interface IngredientEditorProps {
  options: SelectOption[];
  resetSignal: number;
}

export function IngredientEditor({ options, resetSignal }: IngredientEditorProps) {
  const { values, setFieldValue, getFieldMeta, submitCount } =
    useFormikContext<AddRecipeFormValues>();
  const [draft, setDraft] = useState<SelectOption | null>(null);
  const [measure, setMeasure] = useState('');
  const selectId = useId();

  useEffect(() => {
    setDraft(null);
    setMeasure('');
  }, [resetSignal]);

  const isDuplicate = draft
    ? values.ingredients.some((item) => item.ingredientId === draft.value)
    : false;
  const canAdd = Boolean(draft && measure.trim() && !isDuplicate);

  const handleAdd = () => {
    if (!draft || !canAdd) {
      return;
    }

    void setFieldValue('ingredients', [
      ...values.ingredients,
      { ingredientId: draft.value, measure: measure.trim() },
    ]);
    setDraft(null);
    setMeasure('');
  };

  const meta = getFieldMeta('ingredients');
  const error =
    submitCount > 0 && typeof meta.error === 'string' ? meta.error : undefined;

  return (
    <>
      <div className={clsx(css.selectField, css.selectItem)}>
        <label className={fieldStyles.label} htmlFor={selectId}>
          Ingredients
        </label>
        <CustomSelect
          inputId={selectId}
          className={fieldStyles.select}
          options={options}
          value={draft}
          onChange={setDraft}
          placeholder="Add the ingredient"
        />
      </div>
      <input
        className={clsx(fieldStyles.plainInput, css.measureItem)}
        type="text"
        placeholder="Enter quantity"
        value={measure}
        onChange={(event) => setMeasure(event.target.value)}
        maxLength={MEASURE_MAX}
      />
      <div className={css.addItem}>
        <button
          type="button"
          className={buttonStyles.outline}
          onClick={handleAdd}
          disabled={!canAdd}
        >
          Add ingredient
          <Icon className={css.addIcon} name="icon-plus" />
        </button>
        {error ? <p className={css.error}>{error}</p> : null}
      </div>
    </>
  );
}
