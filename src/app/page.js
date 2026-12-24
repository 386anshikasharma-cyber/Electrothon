import Themes from "@/components/Themes/themes";
import Footer from "@/components/footer/footer";
import FireflyCursor from "@/components/cursor/cursor";
import FAQ from "@/components/faq/faq";
import ContactUs from "@/components/contactus/contactus";
import MainPage from "@/components/MainPage/MainPage";
import AboutUs from "@/components/AboutUs/AboutUs";
import AssortedPrizes from "@/components/assortedprizes/AssortedPrizes";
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
      <AboutUs />
      <AssortedPrizes />
      <OrganizersCarousel />
      <Timeline />
      <Testimonials />
      <Themes />
      <Sponsors />
      <FAQ />
      <ContactUs />
      <Footer />
      {/* <EventsGalleryLoader />
      <RunOfShowLoader /> */}
      {/* <FAQ />
      <ContactFooter /> */}
    </>
  );
}
