import { useState } from 'react';
import clsx from 'clsx';
import css from './category-picture.module.css';

interface CategoryPictureProps {
  name: string;
  className?: string;
}

type ImageStatus = 'loading' | 'loaded' | 'error';

const toSlug = (name: string) =>
  name.trim().toLowerCase().replace(/\s+/g, '-');

const toAlt = (name: string) =>
  `${name.charAt(0).toUpperCase()}${name.slice(1).toLowerCase()} category`;

export function CategoryPicture({ name, className }: CategoryPictureProps) {
  const [status, setStatus] = useState<ImageStatus>('loading');

  const file = toSlug(name);
  const alt = toAlt(name);

  const src = (density: '1x' | '2x', ext: string) =>
    `${import.meta.env.BASE_URL}images/categories/${file}-${density}.${ext}`;

  const srcSet = (ext: string) =>
    `${src('1x', ext)} 1x, ${src('2x', ext)} 2x`;

  return (
    <div className={clsx(css.media, className)}>
      {status !== 'loaded' && (
        <span className={css.placeholder} aria-hidden="true">
          {status === 'error' ? 'Failed to load' : <span className={css.spinner} />}
        </span>
      )}

      {status === 'loading' && (
        <span className="visually-hidden">Loading image</span>
      )}

      <picture>
        <source type="image/avif" srcSet={srcSet('avif')} />
        <source type="image/webp" srcSet={srcSet('webp')} />
        <img
          src={src('1x', 'png')}
          alt={alt}
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          className={clsx(css.image, status === 'loaded' && css.imageLoaded)}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      </picture>
    </div>
  );
}
