import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-90200 to-black text-white">
      <Navbar />
      <Hero />
    </main>
  );

}