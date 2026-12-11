import {
  ArrowDown,
  ChevronDown,
  Filter,
  Flag,
  Plus,
  Search,
} from "lucide-react";

const Issues = () => {
  return (
    <>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-xl">Issues</h2>
          <p className="rounded-full bg-green-100 text-green-600 px-3 text-sm">
            All Issues
          </p>
        </div>
        <span className="text-bp-charcoal text-sm ">
          Track, prioritize, and resolve bugs across your projects.
        </span>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
          {/* Open Issues */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm font-medium text-gray-500">Open Issues</p>
            <h2 className="mt-3 text-3xl font-bold text-bp-navy">12</h2>
          </div>

          {/* In Progress */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <h2 className="mt-3 text-3xl font-bold text-bp-navy">5</h2>
          </div>

          {/* Resolved */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm font-medium text-gray-500">Resolved</p>
            <h2 className="mt-3 text-3xl font-bold text-bp-navy">24</h2>
          </div>
        </div>
        <hr className="border-0 border-t border-gray-200 mt-5" />

        <h2 className="font-bold text-xl text-bp-navy mt-6">All Issues</h2>

        <div className="flex flex-col gap-3">
          {/* Search and Status */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                name="searchIssues"
                placeholder="Search issues..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm text-bp-navy outline-none transition focus:border-bp-slate focus:ring-2 focus:ring-bp-slate/10"
              />
            </div>

            <button
              type="button"
              className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-bp-charcoal transition hover:bg-gray-50 sm:w-40"
            >
              <span className="flex items-center gap-2">
                <Filter size={16} />
                Status
              </span>
              <ChevronDown size={15} />
            </button>
          </div>

          {/* Priority and Create Issue */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              className="w-full flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-bp-charcoal transition hover:bg-gray-50 "
            >
              <span className="flex items-center gap-2">
                <Flag size={16} />
                All Priorities
              </span>
              <ChevronDown size={15} />
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-lg bg-bp-navy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-bp-charcoal sm:w-40"
            >
              <Plus size={16} />
              Create Issue
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Issues;
