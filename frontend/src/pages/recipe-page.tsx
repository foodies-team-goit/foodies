import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import RecipeInfo from '../components/recipe-info';
import PopularRecipes from '../components/popular-recipes';
import css from './recipe-page.module.css';

export default function RecipePage() {
  const { id } = useParams();

  // TODO(recipe page): replace the placeholder with shared primitives
  // from components/ui — PathInfo (breadcrumb), MainTitle and SubTitle.
  return (
    <section className={clsx('container', css.page)}>
      {id && <RecipeInfo id={id} />}
      <PopularRecipes />
    </section>
  );
}
