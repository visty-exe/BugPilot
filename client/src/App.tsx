import AppLayout from "./components/layout/AppLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/DashBoard";
import Projects from "./pages/Projects";
import Issues from "./pages/Issues";
import Repositories from "./pages/Repositories";
import Debugger from "./pages/AIDebugger";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { ProjectProvider } from "./context/ProjectContext";
import ProjectDetails from "./pages/ProjectDetails";
import IssueDetails from "./pages/IssueDetails";

const App = () => {
  return (
    <BrowserRouter>
      <ProjectProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/issues" element={<Issues />} />
            <Route path="/repositories" element={<Repositories />} />
            <Route path="/debugger" element={<Debugger />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/issues/:id" element={<IssueDetails />} />
          </Route>
        </Routes>
      </ProjectProvider>
    </BrowserRouter>
  );
};

export default App;
