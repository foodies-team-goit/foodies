import { useFormikContext } from 'formik';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import css from '../../shared/field.module.css';

interface TextFieldProps {
  name: 'title';
  label: string;
  placeholder?: string;
}

export function TextField({ name, label, placeholder }: TextFieldProps) {
  const { getFieldProps, getFieldMeta } = useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);

  return (
    <div className={css.field}>
      <label className={css.label} htmlFor={`recipe-${name}`}>
        {label}
      </label>
      <input
        {...getFieldProps(name)}
        className={css.control}
        id={`recipe-${name}`}
        type="text"
        placeholder={placeholder}
        aria-invalid={Boolean(meta.touched && meta.error)}
      />
      {meta.touched && meta.error ? <p className={css.error}>{meta.error}</p> : null}
    </div>
  );
}
