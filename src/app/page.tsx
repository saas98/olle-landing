import About from "@/components/landing/about";
import Access from "@/components/landing/access";
import Footer from "@/components/landing/footer";
import Header from "@/components/landing/header";
import Hero from "@/components/landing/hero";
import How from "@/components/landing/how";
import Inside from "@/components/landing/inside";
import What from "@/components/landing/what";

export default function Home() {
  return (
    <div className="h-dvh overflow-auto bg-[#F8F8F8]">
      <Header />
      <Hero />
      <About />
      <What />
      <How />
      <Inside />
      <Access />
      <Footer />
    </div>
  );
}
