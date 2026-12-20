import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import Hero from '@/components/hero';
import Categories from '@/components/categories';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks';
import {
  fetchAreas,
  fetchCategories,
  fetchIngredients,
  fetchTestimonials,
} from '@/redux/catalog/catalog-operations';
import Testimonials from '@/components/testimonials';
import { selectCategories } from '@/redux/catalog/catalog-selectors';
import { Loader } from '@/components/loader';

const Recipes = lazy(() => import('@/components/recipes'));

export default function HomePage() {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategoryId = searchParams.get('category');
  const selectedCategoryName = searchParams.get('categoryName') ?? undefined;
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollOnCommitRef = useRef(false);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const categories = useAppSelector(selectCategories);


  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    if (!selectedCategoryId) return;

    dispatch(fetchIngredients());
    dispatch(fetchAreas());
  }, [dispatch, selectedCategoryId]);

  useEffect(() => {
    if (!categories.length) return;

    const node = testimonialsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        dispatch(fetchTestimonials());
        observer.disconnect();
      },
      { rootMargin: '300px' },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [dispatch, categories.length]);

  // setSearchParams commits in a startTransition: scrolling in the handler runs before Recipes mount.
  useLayoutEffect(() => {
    if (!scrollOnCommitRef.current) return;
    scrollOnCommitRef.current = false;
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedCategoryId]);

  const handleSelectCategory = (id: string) => {
    scrollOnCommitRef.current = true;
    setSearchParams({ category: id });
  };

  const handleBackToCategories = () => {
    setSearchParams({});
  };

  return (
    <>
      <Hero />

      <div ref={sectionRef}>
        {selectedCategoryId ? (
            <Suspense fallback={<Loader label="Loading recipes..." />}>
              <Recipes
                key={selectedCategoryId}
                categoryId={selectedCategoryId}
                categoryName={selectedCategoryName}
                onBack={handleBackToCategories}
              />
            </Suspense>

        ) : (
          <Categories onSelectCategory={handleSelectCategory} />
        )}
      </div>

      <div ref={testimonialsRef}>
        <Testimonials />
      </div>
    </>
  );
}
