import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import clsx from 'clsx';
import toast from 'react-hot-toast';
import { catalogApi } from '@/services/catalog.api';
import { RecipeItem } from '@/types/api.types';
import { SectionTitle, SubTitle } from '@/components/ui';
import { Icon } from '@/components/icon/icon';
import RecipeCard from '@/components/recipe-card';
import Pagination from '@/components/pagination';
import CustomSelect from '@/components/custom-select';
import { Loader } from '@/components/loader';
import css from './recipes.module.css';
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks';
import { openAuthModal } from '@/redux/ui/ui-slice';
import {
  selectAreaOptions,
  selectCategories,
  selectIngredientOptions,
} from '@/redux/catalog/catalog-selectors';
import { selectIsLoggedIn } from '@/redux/auth/auth-selectors';

interface RecipesProps {
  categoryId: string;
  categoryName?: string;
  onBack: () => void;
}

const Recipes = ({ categoryId, categoryName, onBack }: RecipesProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const categories = useAppSelector(selectCategories);
  const ingredientOptions = useAppSelector(selectIngredientOptions);
  const areaOptions = useAppSelector(selectAreaOptions);
  const isLoggedIn = useAppSelector(selectIsLoggedIn);

  const [recipes, setRecipes] = useState<RecipeItem[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const sectionRef = useRef<HTMLElement>(null);

  const category = categoryId === 'all' ? undefined : categoryId;
  const ingredientId = searchParams.get('ingredient') ?? undefined;
  const areaId = searchParams.get('area') ?? undefined;
  const page = Number(searchParams.get('page')) || 1;

  const ingredient = ingredientOptions.find((opt) => opt.value === ingredientId) ?? null;
  const area = areaOptions.find((opt) => opt.value === areaId) ?? null;

  const updateParams = (changes: Record<string, string | undefined>, replace = false) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        return next;
      },
      { replace },
    );
  };

  const resolvedCategoryName = useMemo(() => {
    if (categoryName) return categoryName;
    if (categoryId === 'all') return 'All categories';

    return categories.find((cat) => cat.id === categoryId)?.name || 'Recipes';
  }, [categoryId, categoryName, categories]);

  // isLoggedIn is a dependency: isFavorite in the response depends on the viewer.
  useEffect(() => {
    let ignore = false;
    setIsLoading(true);

    catalogApi
      .getRecipes({ category, ingredient: ingredientId, area: areaId, page, limit: 12 })
      .then((data) => {
        if (ignore) return;
        setRecipes(data.items);
        setTotalPages(data.totalPages || 1);
      })
      .catch(() => {
        if (ignore) return;
        toast.error('Failed to fetch recipes');
        setTotalPages(1);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [category, ingredientId, areaId, page, isLoggedIn]);

  const handleAuthorClick = (authorId: string) => {
    if (!isLoggedIn) {
      dispatch(openAuthModal('signIn'));
      return;
    }
    navigate(`/user/${authorId}`);
  };

  const handleToggleFavorite = async (id: string) => {
    if (!isLoggedIn) {
      dispatch(openAuthModal('signIn'));
      return;
    }

    const targetRecipe = recipes.find((r) => r.id === id);
    if (!targetRecipe) return;

    const nextState = !targetRecipe.isFavorite;

    const setFavorite = (recipeId: string, isFavorite: boolean) =>
      setRecipes((prev) =>
        prev.map((recipe) => (recipe.id === recipeId ? { ...recipe, isFavorite } : recipe)),
      );

    setFavorite(id, nextState);

    try {
      if (nextState) {
        const res = await catalogApi.addToFavorites(id);
        setFavorite(res.recipeId, res.isFavorite);
      } else {
        await catalogApi.removeFromFavorites(id);
      }
    } catch {
      setFavorite(id, !nextState);
      toast.error('Failed to update favorites');
    }
  };

  return (
    <section ref={sectionRef} className={clsx('container', css.wrapper)}>

      <div className={css.sectionHeader}>
        <button type="button" className={css.backBtn} onClick={onBack}>
          <Icon name="icon-arrow-left" width={18} height={18} />
          <span>BACK</span>
        </button>
        <SectionTitle>{resolvedCategoryName}</SectionTitle>
      <SubTitle>
        {"Go on a taste journey, where every sip is a sophisticated creative chord, and every dessert is an expression of the most refined gastronomic desires."} </SubTitle>
      </div>
      <div className={css.layout}>
        <aside className={css.filters}>
          <CustomSelect
            placeholder="Ingredients"
            options={ingredientOptions}
            value={ingredient}
            onChange={(opt) => updateParams({ ingredient: opt?.value, page: undefined }, true)}
          />

          <CustomSelect
            placeholder="Area"
            options={areaOptions}
            value={area}
            onChange={(opt) => updateParams({ area: opt?.value, page: undefined }, true)}
          />
        </aside>

        <div className={css.content}>
          {isLoading ? (
            <Loader label="Loading recipes..." />
          ) : recipes?.length > 0 ? (
            <>
              <ul className={css.grid}>
                {recipes.map((recipe) => (
                  <li key={recipe.id}>
                    <RecipeCard
                      recipe={recipe}
                      isFavorite={recipe.isFavorite}
                      onToggleFavorite={(id) => handleToggleFavorite(id)}
                      onAuthorClick={handleAuthorClick}
                    />
                  </li>
                ))}
              </ul>

              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(p) => {
                  sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                  updateParams({ page: String(p) });
                }}
              />
            </>
          ) : (
            <p className={css.empty}>No recipes found for selected filters.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Recipes;
