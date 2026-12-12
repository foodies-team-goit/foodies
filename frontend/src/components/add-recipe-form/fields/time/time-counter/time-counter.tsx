import { useFormikContext } from 'formik';
import { Icon } from '../../../../icon/icon';
import { TIME_MAX, TIME_MIN, TIME_STEP } from '../../../add-recipe-form.constants';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import fieldStyles from '../../shared/field.module.css';
import buttonStyles from '../../shared/button.module.css';
import css from './time-counter.module.css';

export function TimeCounter() {
  const { values, setFieldValue, getFieldMeta, submitCount } =
    useFormikContext<AddRecipeFormValues>();
  const meta = getFieldMeta('time');

  return (
    <div className={fieldStyles.field}>
      <label className={fieldStyles.label}>Cooking time</label>
      <div className={css.row}>
        <button
          type="button"
          className={buttonStyles.iconButton}
          onClick={() => void setFieldValue('time', Math.max(TIME_MIN, values.time - TIME_STEP))}
          disabled={values.time <= TIME_MIN}
          aria-label="Decrease cooking time"
        >
          <Icon name="icon-input-minus" width={16} height={16} />
        </button>

        <span className={css.value}>{values.time} min</span>

        <button
          type="button"
          className={buttonStyles.iconButton}
          onClick={() => void setFieldValue('time', Math.min(TIME_MAX, values.time + TIME_STEP))}
          aria-label="Increase cooking time"
        >
          <Icon name="icon-input-plus" width={16} height={16} />
        </button>
      </div>
      {submitCount > 0 && meta.error ? (
        <p className={fieldStyles.error}>{meta.error}</p>
      ) : null}
    </div>
  );
}
