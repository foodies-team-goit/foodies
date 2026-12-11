import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux-hooks';
import {
  fetchAreas,
  fetchCategories,
  fetchIngredients,
} from '../redux/catalog/catalog-operations';
import {
  selectAreaOptions,
  selectCatalogLoading,
  selectCategoryOptions,
  selectIngredientOptions,
  selectIngredients,
} from '../redux/catalog/catalog-selectors';
import { MainTitle, PageHeader, PathInfo, SubTitle } from '../components/ui';
import { Loader } from '../components/loader/loader';
import AddRecipeForm from '../components/add-recipe-form/add-recipe-form.tsx';

export default function AddRecipePage() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectCatalogLoading);

  const categoryOptions = useAppSelector(selectCategoryOptions);
  const areaOptions = useAppSelector(selectAreaOptions);
  const ingredientOptions = useAppSelector(selectIngredientOptions);
  const ingredientDetails = useAppSelector(selectIngredients);

  useEffect(() => {
    void dispatch(fetchCategories());
    void dispatch(fetchAreas());
    void dispatch(fetchIngredients());
  }, [dispatch]);

  return (
    <section className="container">
      <PathInfo title="Add recipe" />
      <PageHeader>
        <MainTitle>Add recipe</MainTitle>
        <SubTitle tone="dark">Reveal your culinary art, share your favorite recipe and create gastronomic masterpieces with us.
        </SubTitle>
      </PageHeader>


      {isLoading ? <Loader /> : <AddRecipeForm
        categoryOptions={categoryOptions}
        areaOptions={areaOptions}
        ingredientOptions={ingredientOptions}
        ingredientDetails={ingredientDetails}
      />}
    </section>
  );
}
