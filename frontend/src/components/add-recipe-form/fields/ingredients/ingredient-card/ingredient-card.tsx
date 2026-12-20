import { Icon } from '@/components/icon/icon';
import type { IngredientItem } from '@/types/api.types';
import css from './ingredient-card.module.css';

interface IngredientCardProps {
  ingredient?: IngredientItem;
  measure: string;
  onRemove: () => void;
}

export function IngredientCard({ ingredient, measure, onRemove }: IngredientCardProps) {
  const name = ingredient?.name ?? 'Ingredient';

  return (
    <li className={css.card}>
      <div className={css.thumb}>
        {ingredient?.img ? (
          <img
            className={css.image}
            src={ingredient.img}
            alt={name}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>
      <div className={css.info}>
        <span className={css.name} title={name}>
          {name}
        </span>
        <span className={css.measure}>{measure}</span>
      </div>
      <button
        type="button"
        className={css.remove}
        onClick={onRemove}
        aria-label={`Remove ${name}`}
      >
        <Icon name="icon-remove-product" width={16} height={16} />
      </button>
    </li>
  );
}
