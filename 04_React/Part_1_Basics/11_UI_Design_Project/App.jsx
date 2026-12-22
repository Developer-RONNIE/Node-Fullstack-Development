import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeatureCard from "./components/FeatureCard";

const features = [
  { id: 1, tag: "01", title: "Digital Banking", desc: "Fast onboarding and instant virtual cards." },
  { id: 2, tag: "02", title: "Smart Analytics", desc: "Real-time insights into spending and growth." },
  { id: 3, tag: "03", title: "Secure Transfers", desc: "End-to-end encrypted global payouts." }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <HeroSection />
      <section className="max-w-5xl mx-auto px-6 pb-16 grid gap-6 md:grid-cols-3">
        {features.map((item) => (
          <FeatureCard key={item.id} tag={item.tag} title={item.title} desc={item.desc} />
        ))}
      </section>
    </div>
  );
}
