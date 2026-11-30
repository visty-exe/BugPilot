import AppLayout from "./components/layout/AppLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/DashBoard";
import Projects from "./pages/Projects";
import Issues from "./pages/Issues";
import Repositories from "./pages/Repositories";
import Debugger from "./pages/Debugger";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/issues" element={<Issues />} />
          <Route path="/repositories" element={<Repositories />} />
          <Route path="/debugger" element={<Debugger />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
