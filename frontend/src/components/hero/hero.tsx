import clsx from 'clsx';
import css from './hero.module.css';
import { Link } from 'react-router-dom';
import { MainTitle, SubTitle } from '@/components/ui';
import { HeroPicture } from '@/components/hero/hero-picture';
import { useAddRecipeGuard } from '@/hooks/use-add-recipe-guard';

const Hero = () => {
  const handleAddRecipeClick = useAddRecipeGuard();

  return (
    <section className={css.hero}>
      <div className={clsx('container', css.heroContainer)}>
        <MainTitle variant={"hero"}>IMPROVE YOUR CULINARY TALENTS</MainTitle>

        <SubTitle variant={"hero"}>
          Amazing recipes for beginners in the world of cooking, enveloping you in the aromas and
          tastes of various cuisines.
        </SubTitle>

        <Link to="/recipe/add" className={css.ctaButton} onClick={handleAddRecipeClick}>
          ADD RECIPE
        </Link>
      </div>

      <div className={css.imagesWrapper}>
        <HeroPicture name="dessert" className={css.imageSm} loading="eager" fetchPriority="high" />
        <HeroPicture name="beef" className={css.imageLg} loading="eager" fetchPriority="high" />
      </div>
    </section>
  );
};

export default Hero;
