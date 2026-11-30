import Sidebar from "./components/layout/Sidebar";

const App = () => {
  return (
    <div>
      <Sidebar />
      <main className="ml-64 p-8">
        <h1 className="text-2xl font-bold text-bp-navy">
          BugPilot Dashboard
        </h1>
      </main>
    </div>
  );
};

export default App;