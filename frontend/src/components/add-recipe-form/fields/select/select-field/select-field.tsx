import clsx from 'clsx';
import { useFormikContext } from 'formik';
import CustomSelect, { type SelectOption } from '@/components/custom-select/custom-select';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import css from '../../shared/field.module.css';

interface SelectFieldProps {
  name: 'categoryId' | 'areaId';
  label: string;
  options: SelectOption[];
  placeholder: string;
  className?: string;
}

export function SelectField({
  name,
  label,
  options,
  placeholder,
  className,
}: SelectFieldProps) {
  const { values, setFieldValue, getFieldMeta, submitCount } =
    useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);
  const selected = options.find((option) => option.value === values[name]) ?? null;

  return (
    <div className={clsx(css.field, className)}>
      <label className={css.label}>{label}</label>
      <CustomSelect
        className={css.select}
        options={options}
        value={selected}
        placeholder={placeholder}
        onChange={(option) => {
          void setFieldValue(name, option?.value ?? '');
        }}
      />
      {submitCount > 0 && meta.error ? <p className={css.error}>{meta.error}</p> : null}
    </div>
  );
}
