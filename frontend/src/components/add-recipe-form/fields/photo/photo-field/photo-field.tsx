import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import clsx from 'clsx';
import { useFormikContext } from 'formik';
import { Icon } from '@/components/icon/icon';
import type { AddRecipeFormValues } from '@/components/add-recipe-form/add-recipe-form.schema';
import css from './photo-field.module.css';

interface PhotoFieldProps {
  resetSignal: number;
}

export function PhotoField({ resetSignal }: PhotoFieldProps) {
  const { setFieldValue, getFieldMeta, submitCount } =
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
    } else {
      setPreviewUrl(null);
      void setFieldValue('thumb', null);
    }

    event.target.value = '';
  };

  const meta = getFieldMeta('thumb');
  const error = submitCount > 0 && typeof meta.error === 'string' ? meta.error : undefined;

  return (
    <div className={css.field}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handlePhotoChange}
        hidden
      />

      <button
        type="button"
        className={clsx(css.mediaFrame, error && css.mediaFrameError)}
        onClick={() => inputRef.current?.click()}
        aria-label={previewUrl ? 'Replace recipe photo' : 'Upload recipe photo'}
      >
        {previewUrl ? (
          <img className={css.preview} src={previewUrl} alt="" decoding="async" />
        ) : (
          <span className={css.placeholder}>
            <Icon className={css.icon} name="icon-upload-photo" />
            Upload photo
          </span>
        )}
      </button>

      {error ? <p className={css.error}>{error}</p> : null}

      <button
        type="button"
        className={clsx(css.changeButton, !previewUrl && css.changeButtonHidden)}
        onClick={() => inputRef.current?.click()}
      >
        Upload another photo
      </button>
    </div>
  );
}
