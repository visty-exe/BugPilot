import AppLayout from "./components/layout/AppLayout";
import { BrowserRouter, Router, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/DashBoard";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
