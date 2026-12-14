import clsx from 'clsx';
import { useFormikContext } from 'formik';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import css from '../../shared/field.module.css';

interface TextareaFieldProps {
  name: 'description' | 'instructions';
  label: string;
  placeholder?: string;
  rows: number;
  maxLength: number;
  hideLabel?: boolean;
}

export function TextareaField({
  name,
  label,
  placeholder,
  rows,
  maxLength,
  hideLabel = false,
}: TextareaFieldProps) {
  const { values, getFieldProps, getFieldMeta, submitCount } = useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);
  const value = values[name];
  const fieldId = `recipe-${name}`;
  const error =
    submitCount > 0 && typeof meta.error === 'string' ? meta.error : undefined;

  return (
    <div className={css.plainField}>
      <label
        className={hideLabel ? 'visually-hidden' : css.label}
        htmlFor={fieldId}
      >
        {label}
      </label>
      <div className={css.plainRow}>
        <textarea
          {...getFieldProps(name)}
          id={fieldId}
          className={clsx(css.plainTextarea, error && css.inputError)}
          rows={rows}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
        />
        <span className={clsx(css.plainCounter, error && css.counterError)}>
          <span className={clsx(value.length > 0 && css.counterActive)}>
            {value.length}
          </span>
          <span className={clsx(value.length === maxLength && css.counterActive)}>
            /{maxLength}
          </span>
        </span>
      </div>
      {error ? (
        <p className="visually-hidden" id={`${fieldId}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
