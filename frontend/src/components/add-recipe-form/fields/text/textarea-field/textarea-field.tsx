import { useFormikContext } from 'formik';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import css from '../../shared/field.module.css';

interface TextareaFieldProps {
  name: 'description' | 'instructions';
  label: string;
  placeholder?: string;
  rows: number;
  maxLength: number;
}

export function TextareaField({
  name,
  label,
  placeholder,
  rows,
  maxLength,
}: TextareaFieldProps) {
  const { values, getFieldProps, getFieldMeta } = useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);
  const value = values[name];

  return (
    <div className={css.field}>
      <label className={css.label} htmlFor={`recipe-${name}`}>
        {label}
      </label>
      <textarea
        {...getFieldProps(name)}
        className={css.textarea}
        id={`recipe-${name}`}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={Boolean(meta.touched && meta.error)}
      />
      <span className={css.counter}>
        {value.length}/{maxLength}
      </span>
      {meta.touched && meta.error ? <p className={css.error}>{meta.error}</p> : null}
    </div>
  );
}
