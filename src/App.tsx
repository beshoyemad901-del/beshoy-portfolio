import { About } from './components/About';
import { Brands } from './components/Brands';
import { Cases } from './components/Cases';
import { Certifications } from './components/Certifications';
import { Contact, Footer } from './components/Contact';
import { Cursor } from './components/Cursor';
import { Experience } from './components/Experience';
import { Grain } from './components/Grain';
import { Hero } from './components/Hero';
import { Hooks } from './components/Hooks';
import { Intro } from './components/Intro';
import { Method } from './components/Method';
import { Nav } from './components/Nav';
import { Services } from './components/Services';
import { Videos } from './components/Videos';
import { Visuals } from './components/Visuals';

/**
 * The page, in order. Each section is its own component and reads its copy from
 * `src/content/`, so the order here is the only thing that decides the layout.
 */
export function App() {
  return (
    <>
      <Grain />
      <Cursor />
      <Intro />
      <Nav />

      <main>
        <Hero />
        <About />
        <Method />
        <Services />
        <Cases />
        <Hooks />
        <Visuals />
        <Videos />
        <Experience />
        <Brands />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
