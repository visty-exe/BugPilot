import Sidebar from "./components/layout/Sidebar";
import { BrowserRouter } from "react-router-dom";
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Sidebar />
        <main className="ml-64 p-8">
          <h1 className="text-2xl font-bold text-bp-navy">
            BugPilot Dashboard
          </h1>
        </main>
      </BrowserRouter>
    </div>
  );
};

export default App;
