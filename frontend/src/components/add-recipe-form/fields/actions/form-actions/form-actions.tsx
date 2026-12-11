import { useFormikContext } from 'formik';
import { Icon } from '../../../../icon/icon';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import buttonStyles from '../../shared/button.module.css';

export function FormActions() {
  const { isSubmitting, resetForm } = useFormikContext<AddRecipeFormValues>();

  return (
    <>
      <button
        type="button"
        className={buttonStyles.iconButton}
        onClick={() => resetForm()}
        aria-label="Reset form"
      >
        <Icon name="icon-delete-default" width={20} height={20} />
      </button>

      <button type="submit" className={buttonStyles.primary} disabled={isSubmitting}>
        {isSubmitting ? 'Publishing...' : 'Publish'}
      </button>
    </>
  );
}
