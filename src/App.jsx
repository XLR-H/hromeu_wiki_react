import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import CharacterPage from "./pages/CharacterPage";
import TocList from "./pages/TocList";
import TocPage from "./pages/TocPage";
import Projects from "./pages/Projects";
import ProjectPage from "./pages/ProjectPage";

function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/character/:id" element={<CharacterPage />} />

        {/* TOCs */}
        <Route path="/tocs" element={<TocList />} />
        <Route path="/toc/:id" element={<TocPage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/project/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
