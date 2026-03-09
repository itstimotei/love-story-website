import Hero from "@/components/wedding/Hero";
import Gallery from "@/components/wedding/Gallery";
import InvitationMessage from "@/components/wedding/InvitationMessage";
import Timeline from "@/components/wedding/Timeline";
import DressCode from "@/components/wedding/DressCode";
import Locations from "@/components/wedding/Locations";
import RSVP from "@/components/wedding/RSVP";
import Footer from "@/components/wedding/Footer";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      {/* Background with blur/desaturation/overlay */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url('/placeholder.svg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(20px) saturate(0.4)",
        }}
      />
      <div
        className="fixed inset-0 z-0"
        style={{ backgroundColor: "rgba(246, 241, 232, 0.75)" }}
      />

      {/* Card container */}
      <div className="relative z-10 flex justify-center px-3 py-6 md:py-12">
        <div
          className="w-full bg-card rounded-[28px] overflow-hidden"
          style={{
            maxWidth: 480,
            boxShadow: "var(--shadow-card)",
          }}
        >
          <Hero />
          <div className="w-16 h-px bg-accent mx-auto" />
          <Gallery />
          <div className="w-16 h-px bg-accent mx-auto" />
          <InvitationMessage />
          <div className="w-16 h-px bg-accent mx-auto" />
          <Timeline />
          <div className="w-16 h-px bg-accent mx-auto" />
          <DressCode />
          <div className="w-16 h-px bg-accent mx-auto" />
          <Locations />
          <div className="w-16 h-px bg-accent mx-auto" />
          <RSVP />
          <div className="w-16 h-px bg-accent mx-auto" />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
