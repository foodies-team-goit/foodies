import { Icon } from '@/components/icon/icon';
import css from './category-card.module.css';
import { CategoryPicture } from '@/components/category-card/category-picture';

interface CategoryCardProps {
  id: string;
  name: string;
  onSelect: (categoryId: string) => void;
};

const CategoryCard = ({ id, name, onSelect }: CategoryCardProps) => {
  return (
    <article className={css.card} onClick={() => onSelect(id)}>
      {name && <CategoryPicture name={name} />}

      <div className={css.footer}>
        <span className={css.badge}>{name}</span>

        <button
          type="button"
          className={css.arrowCircle}
          aria-label={`Select ${name} category`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(id);
          }}
        >
          <Icon name="icon-arrow-up-right" width={18} height={18} />
        </button>
      </div>
    </article>
  );
};

export default CategoryCard;
