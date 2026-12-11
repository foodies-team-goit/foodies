import { useFormikContext } from 'formik';
import CustomSelect, { type SelectOption } from '../../../../custom-select/custom-select';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import css from '../../shared/field.module.css';

interface SelectFieldProps {
  name: 'categoryId' | 'areaId';
  label: string;
  options: SelectOption[];
  placeholder: string;
}

export function SelectField({ name, label, options, placeholder }: SelectFieldProps) {
  const { values, setFieldValue, setFieldTouched, getFieldMeta } =
    useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);
  const selected = options.find((option) => option.value === values[name]) ?? null;

  return (
    <div className={css.field}>
      <label className={css.label}>{label}</label>
      <CustomSelect
        className={css.select}
        options={options}
        value={selected}
        placeholder={placeholder}
        onChange={(option) => {
          void setFieldValue(name, option?.value ?? '');
          void setFieldTouched(name, true);
        }}
      />
      {meta.touched && meta.error ? <p className={css.error}>{meta.error}</p> : null}
    </div>
  );
}
