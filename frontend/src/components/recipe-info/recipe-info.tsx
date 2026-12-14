import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { catalogApi } from '@/services/catalog.api';
import { RecipeDetails } from '@/types/api.types';
import { useAppSelector } from '@/hooks/redux-hooks';
import { selectIsLoggedIn } from '@/redux/auth/auth-selectors';
import { Loader } from '@/components/loader/loader';
import PathInfo from '@/components/path-info';
import RecipeMainInfo from '@/components/recipe-main-info';
import RecipeIngredients from '@/components/recipe-ingredients';
import RecipePreparation from '@/components/recipe-preparation';
import css from './recipe-info.module.css';

interface RecipeInfoProps {
  id: string;
}

const RecipeInfo = ({ id }: RecipeInfoProps) => {
  const navigate = useNavigate();
  const isLoggedIn = useAppSelector(selectIsLoggedIn);

  const [recipe, setRecipe] = useState<RecipeDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    const fetchRecipe = async () => {
      setIsLoading(true);
      try {
        const data = await catalogApi.getRecipeById(id);
        if (!ignore) {
          setRecipe(data);
        }
      } catch {
        if (!ignore) {
          setRecipe(null);
          toast.error('Failed to load recipe');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchRecipe();

    return () => {
      ignore = true;
    };
  }, [id, isLoggedIn]);

  const handleAuthorClick = (authorId: string) => {
    if (!isLoggedIn) {
      toast.error('Please sign in to view the author profile');
      return;
    }
    navigate(`/user/${authorId}`);
  };

  const handleToggleFavorite = async () => {
    if (!recipe) return;

    if (!isLoggedIn) {
      toast.error('Please sign in to add recipes to favorites');
      return;
    }

    const wasFavorite = recipe.isFavorite;
    setRecipe({ ...recipe, isFavorite: !wasFavorite });

    try {
      if (wasFavorite) {
        await catalogApi.removeFromFavorites(recipe.id);
      } else {
        await catalogApi.addToFavorites(recipe.id);
      }
    } catch {
      setRecipe({ ...recipe, isFavorite: wasFavorite });
      toast.error('Failed to update favorites');
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!recipe) {
    return <p className={css.notFound}>Recipe not found.</p>;
  }

  return (
    <>
      <PathInfo title={recipe.title} />
      <RecipeMainInfo recipe={recipe} onAuthorClick={handleAuthorClick}>
        <RecipeIngredients ingredients={recipe.ingredients} />
        <RecipePreparation
          instructions={recipe.instructions}
          isFavorite={recipe.isFavorite}
          onToggleFavorite={handleToggleFavorite}
        />
      </RecipeMainInfo>
    </>
  );
};

export default RecipeInfo;
