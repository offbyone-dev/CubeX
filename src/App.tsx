import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Workspace from "./pages/Workspace";
import Visualizer from "./pages/Visualizer";
import Solved from "./pages/Solved";
import Solve from "./pages/Solve";

function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route
            path="/visualizer"
            element={<Visualizer />}
          />

          <Route
            path="/solved"
            element={<Solved />}
          />
        </Route>

        <Route
          path="/workspace"
          element={<Workspace />}
        />

        <Route
          path="/solve"
          element={<Solve />}
        />

      </Routes>
    </BrowserRouter>
  );
}