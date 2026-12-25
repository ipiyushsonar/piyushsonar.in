import Hero from "../components/home/hero";
import About from "../components/home/about";
import Projects from "../components/home/projects";
import Footer from "../components/home/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Hero />
      <main id="main-content" className="flex-1">
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
