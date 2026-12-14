import { useFormikContext } from 'formik';
import { Icon } from '../../../../icon/icon';
import { AddRecipeFormValues, addRecipeInitialValues } from '../../../add-recipe-form.schema';
import buttonStyles from '../../shared/button.module.css';

export function FormActions() {
  const { isSubmitting, resetForm } = useFormikContext<AddRecipeFormValues>();

  return (
    <>
      <button
        type="button"
        className={buttonStyles.iconButton}
        onClick={() => resetForm({ values: addRecipeInitialValues })}
        aria-label="Reset form"
      >
        <Icon name="icon-trash" width={20} height={20} />
      </button>

      <button type="submit" className={buttonStyles.primary} disabled={isSubmitting}>
        {isSubmitting ? 'Publishing...' : 'Publish'}
      </button>
    </>
  );
}
