import Themes from "@/components/Themes/themes";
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
      <MainPage />
      <AboutUs />
      <AssortedPrizes />
      <NewPrizeSection />
      <OrganizersCarousel />
      <Timeline />
      <Testimonials />
      <Themes />
      <Sponsors />
      <FAQ />
      <ContactUs />
      {/* <EventsGalleryLoader />
      <RunOfShowLoader /> */}
      {/* <FAQ />
      <ContactFooter /> */}
    </>
  );
}
