import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Loadout from "@/components/Loadout";
import ServicesMenu from "@/components/ServicesMenu";
import Dispatch from "@/components/Dispatch";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import AudioToggle from "@/components/AudioToggle";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-zinc-950">
      <Navbar />
      <Hero />
      <Loadout />
      <ServicesMenu />
      <Dispatch />
      {/* Bottom-right: Diagnostic Comms (WhatsApp) */}
      <WhatsAppWidget />
      {/* Bottom-left: BGM toggle */}
      <AudioToggle />
    </main>
  );
}
