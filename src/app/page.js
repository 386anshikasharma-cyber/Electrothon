import Themes from "@/components/Themes/themes";
import Footer from "@/components/footer/footer";
import FireflyCursor from "@/components/cursor/cursor";
import Seam from "../components/Seam/Seam";
import FAQ from "@/components/faq/faq";
import ContactUs from "@/components/contactus/contactus";
import MainPage from "@/components/MainPage/MainPage";
import AboutUs from "@/components/AboutUs/AboutUs";
import AssortedPrizes from "@/components/assortedprizes/AssortedPrizes";
import NewPrizeSection from "@/components/NewPrizeSection/NewPrizeSection";
import OrganizersCarousel from "@/components/Organizers/OrganizersCarousel";
// import EventsGalleryLoader from "@/components/Gallery/EventsGalleryLoader";
import Timeline from "@/components/Timeline/Timeline";
import Sponsors from "@/components/Sponsors/Sponsors";
import Testimonials from "@/components/Testimonials/Testimonials";
// import FAQ from "@/components/FAQ/FAQ";
// import ContactFooter from "@/components/ContactFooter/ContactFooter";

export default function Home() {
  return (
    <>
      <FireflyCursor />
      <MainPage />
      <Seam color="#787080" />
      <AboutUs />
      <Seam color="#9F736B" />
      <AssortedPrizes />
      <NewPrizeSection />
      <OrganizersCarousel />
      <Seam color="#88809C" />
      <Timeline />
      <Seam color="#684052" />
      <Testimonials />
      <Seam color="#827482" />
      <Themes />
      <Seam color="#787080" />
      <Sponsors />
      <Seam color="#443034" />
      <FAQ />
      <Seam color="#A77B70" />
      <ContactUs />
      <Seam color="#E9B69E" />
      <Footer />
      {/* <EventsGalleryLoader />
      <RunOfShowLoader /> */}
      {/* <FAQ />
      <ContactFooter /> */}
    </>
  );
}
