import { useRoute } from './lib/route';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Projects from './pages/Projects';
import Roadmap from './pages/Roadmap';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

export default function App() {
  const page = useRoute();
  return (
    <>
      <Nav page={page} />
      <main>
        {page === 'home' && <Home />}
        {page === 'solutions' && <Solutions />}
        {page === 'projects' && <Projects />}
        {page === 'roadmap' && <Roadmap />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
        {page === 'privacy' && <Privacy />}
      </main>
      <Footer />
    </>
  );
}
