import { useEffect, useState } from 'react';
import { useFormikContext } from 'formik';
import CustomSelect, { type SelectOption } from '../../../../custom-select/custom-select';
import { Icon } from '../../../../icon/icon';
import { MEASURE_MAX } from '../../../add-recipe-form.constants';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import fieldStyles from '../../shared/field.module.css';
import buttonStyles from '../../shared/button.module.css';
import css from './ingredient-editor.module.css';

interface IngredientEditorProps {
  options: SelectOption[];
  resetSignal: number;
}

export function IngredientEditor({ options, resetSignal }: IngredientEditorProps) {
  const { values, setFieldValue, setFieldTouched, getFieldMeta } =
    useFormikContext<AddRecipeFormValues>();
  const [draft, setDraft] = useState<SelectOption | null>(null);
  const [measure, setMeasure] = useState('');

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
    void setFieldTouched('ingredients', true);
    setDraft(null);
    setMeasure('');
  };

  const meta = getFieldMeta('ingredients');
  const error = meta.touched && typeof meta.error === 'string' ? meta.error : undefined;

  return (
    <div className={css.editor}>
      <CustomSelect
        className={fieldStyles.select}
        options={options}
        value={draft}
        onChange={setDraft}
        placeholder="Add the ingredient"
      />
      <input
        className={fieldStyles.control}
        type="text"
        placeholder="Enter quantity"
        value={measure}
        onChange={(event) => setMeasure(event.target.value)}
        maxLength={MEASURE_MAX}
      />
      <button
        type="button"
        className={buttonStyles.outline}
        onClick={handleAdd}
        disabled={!canAdd}
      >
        Add ingredient+
        <Icon name="icon-input-plus" width={20} height={20} />
      </button>
      {error ? <p className={css.error}>{error}</p> : null}
    </div>
  );
}
