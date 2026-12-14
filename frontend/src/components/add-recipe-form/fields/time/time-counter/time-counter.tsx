import clsx from 'clsx';
import { useFormikContext } from 'formik';
import { Icon } from '@/components/icon/icon';
import { TIME_MAX, TIME_MIN, TIME_STEP } from '@/components/add-recipe-form/add-recipe-form.constants';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import fieldStyles from '../../shared/field.module.css';
import buttonStyles from '../../shared/button.module.css';
import css from './time-counter.module.css';

interface TimeCounterProps {
  className?: string;
}

export function TimeCounter({ className }: TimeCounterProps) {
  const { values, setFieldValue, setFieldTouched, getFieldMeta, submitCount } =
    useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta('time');
  const isActive = Boolean(meta.touched);

  const incrementTime = () => {
    const nextValue = values.time <= TIME_MIN ? TIME_STEP : values.time + TIME_STEP;
    void setFieldValue('time', Math.min(TIME_MAX, nextValue));
    void setFieldTouched('time', true, false);
  };

  const decrementTime = () => {
    const nextValue = values.time <= TIME_STEP ? TIME_MIN : values.time - TIME_STEP;
    void setFieldValue('time', Math.max(TIME_MIN, nextValue));
    void setFieldTouched('time', true, false);
  };

  return (
    <div className={clsx(fieldStyles.field, className)}>
      <label className={fieldStyles.label}>Cooking time</label>
      <div className={css.row}>
        <button
          type="button"
          className={buttonStyles.iconButton}
          onClick={decrementTime}
          disabled={values.time <= TIME_MIN}
          aria-label="Decrease cooking time"
        >
          <Icon className={css.icon} name="icon-input-minus" />
        </button>

        <span className={clsx(css.value, isActive && css.valueActive)}>
          {values.time} min
        </span>

        <button
          type="button"
          className={buttonStyles.iconButton}
          onClick={incrementTime}
          aria-label="Increase cooking time"
        >
          <Icon className={css.icon} name="icon-input-plus" />
        </button>
      </div>
      {submitCount > 0 && meta.error ? (
        <p className={fieldStyles.error}>{meta.error}</p>
      ) : null}
    </div>
  );
}
