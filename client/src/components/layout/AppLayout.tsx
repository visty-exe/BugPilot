import Sidebar from "./Sidebar";
import Dashboard from "../../pages/DashBoard";
import { Outlet } from "react-router-dom";
const AppLayout = () => {
  return (
    <>
      <div className="min-h-screen bg-bp-white">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
    </>
  );
};

export default AppLayout;
