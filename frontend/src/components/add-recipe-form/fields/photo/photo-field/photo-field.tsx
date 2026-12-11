import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useFormikContext } from 'formik';
import { Icon } from '../../../../icon/icon';
import type { AddRecipeFormValues } from '../../../add-recipe-form.schema';
import css from './photo-field.module.css';

interface PhotoFieldProps {
  resetSignal: number;
}

export function PhotoField({ resetSignal }: PhotoFieldProps) {
  const { setFieldValue, setFieldTouched, getFieldMeta } =
    useFormikContext<AddRecipeFormValues>();
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    setPreviewUrl(null);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }, [resetSignal]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;

    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      void setFieldValue('thumb', file);
      void setFieldTouched('thumb', true);
    } else {
      setPreviewUrl(null);
      void setFieldValue('thumb', null);
    }

    event.target.value = '';
  };

  const meta = getFieldMeta('thumb');

  return (
    <div className={css.field}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handlePhotoChange}
        hidden
      />

      {previewUrl ? (
        <>
          <img className={css.preview} src={previewUrl} alt="Recipe preview" />
          <button
            type="button"
            className={css.changeButton}
            onClick={() => inputRef.current?.click()}
          >
            Upload another photo
          </button>
        </>
      ) : (
        <button
          type="button"
          className={css.uploadButton}
          onClick={() => inputRef.current?.click()}
        >
          <Icon name="icon-upload-photo" width={24} height={24} />
          Upload photo
        </button>
      )}

      {meta.touched && meta.error ? <p className={css.error}>{meta.error}</p> : null}
    </div>
  );
}
