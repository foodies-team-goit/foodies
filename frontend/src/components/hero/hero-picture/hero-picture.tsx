type HeroImageName = 'dessert' | 'beef';

const HERO_IMAGES = {
  dessert: {
    file: 'dessert',
    alt: 'Chocolate dessert',
    width: 148,
    height: 139,
  },
  beef: {
    file: 'beef-wellington',
    alt: 'Beef Wellington',
    width: 353,
    height: 330,
  },
} satisfies Record<HeroImageName, { file: string; alt: string; width: number; height: number }>;

interface HeroPictureProps {
  name: HeroImageName;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function HeroPicture({ name, className, loading, fetchPriority }: HeroPictureProps) {
  const image = HERO_IMAGES[name];

  const src = (part: string, density: '1x' | '2x', ext: string) =>
    `${import.meta.env.BASE_URL}images/hero/${image.file}${part}-${density}.${ext}`;

  const srcSet = (part: string, ext: string) =>
    `${src(part, '1x', ext)} 1x, ${src(part, '2x', ext)} 2x`;

  return (
    <picture>
      <source
        media="(max-width: 767px)"
        type="image/avif"
        srcSet={srcSet('-mobile', 'avif')}
      />
      <source
        media="(max-width: 767px)"
        type="image/webp"
        srcSet={srcSet('-mobile', 'webp')}
      />
      <source type="image/avif" srcSet={srcSet('', 'avif')} />
      <source type="image/webp" srcSet={srcSet('', 'webp')} />
      <img
        src={src('', '1x', 'png')}
        alt={image.alt}
        className={className}
        width={image.width}
        height={image.height}
        loading={loading}
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
