import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import RobotAssistant from "./components/RobotAssistant";
import SpaceScene from "./components/SpaceScene";

export default function App() {
  return <><SpaceScene /><Navbar /><main><Hero /><About /><Skills /><Education /><Projects /><Certifications /><Achievements /><Contact /></main><Footer /><RobotAssistant /></>;
}