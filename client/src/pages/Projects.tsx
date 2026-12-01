import { Plus, Search } from "lucide-react";
const Projects = () => {
  return (
    <>
      {/* Header  */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5">
        <div>
          <h2 className="font-bold text-lg text-bp-navy">Projects</h2>
          <p className="text-sm text-bp-charcoal">
            Manage and track your development projects.
          </p>
        </div>
        <div>
          <button className="rounded-lg bg-bp-navy px-4 py-3 text-sm font-medium text-white transition hover:bg-bp-slate cursor-pointer">
            <span className="flex items-center gap-2">
              <Plus size={18} />
              Create Project
            </span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mt-5">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          placeholder="Search projects..."
          className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-bp-slate"
        />
      </div>
    </>
  );
};

export default Projects;
