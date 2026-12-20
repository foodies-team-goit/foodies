import { useFormikContext } from 'formik';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import css from '../../shared/field.module.css';

type TextFieldVariant = 'plain' | 'boxed';

interface TextFieldProps {
  name: 'title';
  label: string;
  placeholder?: string;
  variant?: TextFieldVariant;
}

export function TextField({
  name,
  label,
  placeholder,
  variant = 'plain',
}: TextFieldProps) {
  const { getFieldProps, getFieldMeta, submitCount } = useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);
  const inputId = `recipe-${name}`;
  const isPlain = variant === 'plain';

  return (
    <div className={css.field}>
      <label
        className={isPlain ? 'visually-hidden' : css.label}
        htmlFor={inputId}
      >
        {label}
      </label>
      <input
        {...getFieldProps(name)}
        id={inputId}
        className={isPlain ? css.titleInput : css.control}
        type="text"
        placeholder={placeholder ?? 'The name of the recipe'}
        aria-invalid={Boolean(submitCount > 0 && meta.error)}
      />
      {submitCount > 0 && meta.error ? <p className={css.error}>{meta.error}</p> : null}
    </div>
  );
}
