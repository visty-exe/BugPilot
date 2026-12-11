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

        <div className="flex flex-col gap-4">
          <div className="flex gap-3 items-center ">
            <div className="relative ">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                className=" border border-gray-200 px-9 outline-none py-2 rounded-lg"
                type="text"
                name="searchIssues"
                placeholder="Search Issues"
              />
            </div>
            <button
              type="button"
              className="flex gap-2 items-center justify-center border border-gray-200 px-5 py-2 rounded-lg cursor-pointer text-bp-charcoal"
            >
              <Filter size={15} />
              Status
              <ChevronDown className="mt-1" size={15} />
            </button>
          </div>

          <div className="flex gap-3 items-center ">
            <div className="relative ">
              <button
                className="text-bp-charcoal flex gap-3 items-center justify-between border border-gray-200 px-9 outline-none py-2 rounded-lg cursor-pointer"
                type="button"
              >
                {" "}
                <Flag size={15} />
                All Priorities
                <ChevronDown className="mt-1" size={15} />{" "}
              </button>
            </div>
            <button
              type="button"
              className="bg-bp-navy transition text-white hover:bg-bp-charcoal flex gap-2 items-center justify-center border border-gray-200 px-5 py-2 rounded-lg cursor-pointer text-bp-charcoal"
            >
              <Plus size={15} />
              Create Issue
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Issues;
