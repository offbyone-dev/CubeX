import { BrowserRouter,Routes,Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Workspace from "./pages/Workspace";
import Visualizer from "./pages/Visualizer";
import Solved from "./pages/Solved";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workspace" element={<Workspace />} />
        <Route path="/visualizer" element={<Visualizer />} />
        <Route path="/solved" element={<Solved />} />
      </Routes>
    </BrowserRouter>
  );
}