import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { GhostMind } from "./pages/GhostMind";
import { Home } from "./pages/Home";
import { InstaDemo } from "./pages/InstaDemo";
import { Privacy } from "./pages/Privacy";
import { Support } from "./pages/Support";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/ghost-mind" element={<GhostMind />} />
        <Route path="/instademo" element={<InstaDemo />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
      </Route>
    </Routes>
  );
}
