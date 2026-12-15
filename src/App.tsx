import { About } from './components/About';
import { Backdrop } from './components/Backdrop';
import { Brands } from './components/Brands';
import { Cases } from './components/Cases';
import { Certifications } from './components/Certifications';
import { Contact, Footer } from './components/Contact';
import { Experience } from './components/Experience';
import { Grain } from './components/Grain';
import { Hero } from './components/Hero';
import { Hooks } from './components/Hooks';
import { Method } from './components/Method';
import { Nav } from './components/Nav';
import { Opening } from './components/Opening';
import { Quill } from './components/Quill';
import { Services } from './components/Services';
import { Videos } from './components/Videos';
import { Visuals } from './components/Visuals';

/**
 * The page, in order. Each section is its own component and reads its copy from
 * `src/content/`, so the order here is the only thing that decides the layout.
 *
 * `Backdrop` is the layer of doodles behind the copy (a pen drawing a line, a
 * bubble that pops). `Quill` is the pointer. `Opening` is the set switching on.
 */
export function App() {
  return (
    <>
      <Backdrop />
      <Grain />
      <Quill />
      <Opening />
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
