import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks';
import {
  fetchAreas,
  fetchCategories,
  fetchIngredients,
} from '@/redux/catalog/catalog-operations';
import {
  selectAreaOptions,
  selectCatalogError,
  selectCategoryOptions,
  selectIngredientOptions,
  selectIngredients,
} from '@/redux/catalog/catalog-selectors';
import { MainTitle, PageHeader, PathInfo, SubTitle } from '@/components/ui';
import { Loader } from '@/components/loader';
import AddRecipeForm from '@/components/add-recipe-form/add-recipe-form';
import clsx from 'clsx';
import css from './add-recipe-page.module.css';

export default function AddRecipePage() {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectCatalogError);

  const categoryOptions = useAppSelector(selectCategoryOptions);
  const areaOptions = useAppSelector(selectAreaOptions);
  const ingredientOptions = useAppSelector(selectIngredientOptions);
  const ingredientDetails = useAppSelector(selectIngredients);

  // Empty list = not loaded yet: the fetch thunks use the same rule in their `condition`.
  const isReady =
    categoryOptions.length > 0 && areaOptions.length > 0 && ingredientOptions.length > 0;

  useEffect(() => {
    void dispatch(fetchCategories());
    void dispatch(fetchAreas());
    void dispatch(fetchIngredients());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error, { id: 'add-recipe-catalog' });
  }, [error]);

  return (
    <section className={clsx('container', css.page)}>
      <PathInfo title="Add recipe" />
      <PageHeader>
        <MainTitle>Add recipe</MainTitle>
        <SubTitle tone="dark">Reveal your culinary art, share your favorite recipe and create gastronomic masterpieces with us.
        </SubTitle>
      </PageHeader>


      {!isReady ? (error ? null : <Loader />) : <AddRecipeForm
        categoryOptions={categoryOptions}
        areaOptions={areaOptions}
        ingredientOptions={ingredientOptions}
        ingredientDetails={ingredientDetails}
      />}
    </section>
  );
}
