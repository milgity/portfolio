import Hero from "./components//Hero/Hero.jsx";
import About from "./components/About/About.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Skills from "./components/Skills/Skills.jsx"
import Projects from "./components/Projects/Projects.jsx";
function App() {
  return (
    <div>
    <Navbar />

      <Hero />
      <About />
      <Skills/>
      <Projects/>
</div>
   
  );
}

export default App;