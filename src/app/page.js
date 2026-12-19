import MainPage from "@/components/MainPage/MainPage";
import AboutUs from "@/components/AboutUs/AboutUs";
import AssortedPrizes from "@/components/assortedprizes/AssortedPrizes";
import NewPrizeSection from "@/components/NewPrizeSection/NewPrizeSection";
// import EventsGalleryLoader from "@/components/Gallery/EventsGalleryLoader";
// import RunOfShowLoader from "@/components/Timeline/RunOfShowLoader";
// import Sponsors from "@/components/Sponsors/Sponsors";
import Testimonials from "@/components/Testimonials/Testimonials";
// import Organizers from "@/components/Organisers/Organisers";
// import FAQ from "@/components/FAQ/FAQ";
// import ContactFooter from "@/components/ContactFooter/ContactFooter";

export default function Home() {
  return (
    <>
      <MainPage />
      <AboutUs />
      <AssortedPrizes />
      <NewPrizeSection />
      {/* <EventsGalleryLoader />
      <RunOfShowLoader />
      <Sponsors /> */}
      <Testimonials />
      {/* <Organizers />
      <FAQ />
      <ContactFooter /> */}
    </>
  );
}
