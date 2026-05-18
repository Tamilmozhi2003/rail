import Hero from "../components/Hero";
import PNRSearch from "../components/PNRSearch";
import FoodCategories from "../components/FoodCategories";
import FeaturedRestaurants from "../components/FeaturedRestaurants";
import PopularMeals from "../components/PopularMeals";
import WhyChooseUs from "../components/WhyChooseUs";
import DeliveryProcess from "../components/DeliveryProcess";
import Statistics from "../components/Statistics";
import MobileApp from "../components/MobileApp";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <>
      <Hero />
      <PNRSearch />
      <FoodCategories />
      <FeaturedRestaurants />
      <PopularMeals />
      <WhyChooseUs />
      <DeliveryProcess />
      <Statistics />
      <MobileApp />
      <Testimonials />
    </>
  );
};

export default Home;
