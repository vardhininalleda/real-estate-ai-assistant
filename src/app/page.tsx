import { TopBanner } from "@/components/site/top-banner";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Overview } from "@/components/site/overview";
import { Plots } from "@/components/site/plots";
import { Amenities } from "@/components/site/amenities";
import { Location } from "@/components/site/location";
import { Approvals } from "@/components/site/approvals";
import { Gallery } from "@/components/site/gallery";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { ChatWidget } from "@/components/chatbot/chat-widget";

export default function Home() {
  return (
    <>
      <div className="sticky top-0 z-50">
        <TopBanner />
        <Navbar />
      </div>
      <main>
        <Hero />
        <Overview />
        <Plots />
        <Amenities />
        <Location />
        <Approvals />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
