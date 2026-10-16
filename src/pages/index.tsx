import { FC, memo } from "react";

import Page from "../components/Layout/Page";
import About from "../components/Sections/About";
import Contact from "../components/Sections/Contact";
import Footer from "../components/Sections/Footer";
import Hero from "../components/Sections/Hero";
import Header from "../components/Sections/Header";
import Portfolio from "../components/Sections/Portfolio";
import Resume from "../components/Sections/Resume";
import Testimonials from "../components/Sections/Testimonials";
import { homePageMeta } from "../data/data";

const Home: FC = memo(function Home() {
  return (
    <Page {...homePageMeta}>
      <Header />
      <Hero />
      <About />
      <Portfolio />
      <Resume />
      <Testimonials />
      <Contact />
      <Footer />
    </Page>
  );
});

Home.displayName = "Home";

export default Home;
