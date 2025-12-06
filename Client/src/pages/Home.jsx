import AboutUs from "../Components/AboutUs";
import ContactUs from "../Components/ContactUs";
import Footer from "../Components/Footer";
import HeroMap from "../Components/HeroMap";
import HomePage from "../Components/HomePage";
import OurValues from "../Components/OurValues";
import PlansSection from "../Components/PlansSection";

const Home = () => {
  return (
    <>
      <HomePage />
      <AboutUs />
      <PlansSection />
      <OurValues />
      <ContactUs/>
      <HeroMap/>
    </>
  );
};

export default Home;
