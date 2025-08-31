import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Clients from "./components/sections/Clients";
import Management from "./components/sections/Management";
import CTA from "./components/sections/CTA";

export default function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Clients />
      <Management />
      <CTA />
    </div>
  );
}
