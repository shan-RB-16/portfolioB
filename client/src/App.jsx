import Sidebar from "./components/Sidebar.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Writing from "./components/Writing.jsx";
import ContentFooter from "./components/ContentFooter.jsx";

export default function App() {
  return (
    <div className="shell" id="top">
      <Sidebar />
      <main className="content">
        <About />
        <Experience />
        <Projects />
        <Writing />
        <ContentFooter />
      </main>
    </div>
  );
}
