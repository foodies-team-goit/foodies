import clsx from 'clsx';
import { useFormikContext } from 'formik';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import css from '../../shared/field.module.css';

type TextareaFieldVariant = 'plain' | 'boxed';

interface TextareaFieldProps {
  name: 'description' | 'instructions';
  label: string;
  placeholder?: string;
  rows: number;
  maxLength: number;
  variant?: TextareaFieldVariant;
}

export function TextareaField({
                                name,
                                label,
                                placeholder,
                                rows,
                                maxLength,
                                variant = 'boxed',
                              }: TextareaFieldProps) {
  const { values, getFieldProps, getFieldMeta, submitCount } = useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta(name);
  const value = values[name];
  const fieldId = `recipe-${name}`;
  const error =
    submitCount > 0 && typeof meta.error === 'string' ? meta.error : undefined;
  const isPlain = variant === 'plain';

  if (isPlain) {
    return (
      <div className={css.plainField}>
        <label className="visually-hidden" htmlFor={fieldId}>
          {label}
        </label>
        <div className={css.plainRow}>
          <textarea
            {...getFieldProps(name)}
            id={fieldId}
            className={css.plainTextarea}
            rows={rows}
            maxLength={maxLength}
            placeholder={placeholder}
            aria-invalid={Boolean(error)}
          />
          <span className={css.plainCounter}>
            <span className={clsx(value.length > 0 && css.counterActive)}>
              {value.length}
            </span>
            <span className={clsx(value.length === maxLength && css.counterActive)}>
              /{maxLength}
            </span>
          </span>
        </div>
        {error ? <p className={css.error}>{error}</p> : null}
      </div>
    );
  }

  return (
    <div className={css.field}>
      <label className={css.label} htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        {...getFieldProps(name)}
        id={fieldId}
        className={css.textarea}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
      />
      <span className={css.counter}>
        <span className={clsx(value.length > 0 && css.counterActive)}>{value.length}</span>
        <span className={clsx(value.length === maxLength && css.counterActive)}>/{maxLength}</span>
      </span>
      {error ? <p className={css.error}>{error}</p> : null}
    </div>
  );
}
