import {
  ArrowDown,
  Check,
  ChevronDown,
  Filter,
  Flag,
  Plus,
  Search,
} from "lucide-react";

import { useState, useContext } from "react";
import { ProjectContext, type Issue } from "../context/ProjectContext";
import { useNavigate } from "react-router-dom";

const Issues = () => {
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isPriorityOpen, setIsPriorityOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedPriority, setSelectedPriority] = useState("All Priorities");
  const navigate = useNavigate();
  const statusOptions = ["All Status", "Open", "In Progress", "Resolved"];
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("Issues must be used within ProjectProvider");
  }

  const { projects, mockIssues, setMockIssues } = context;
  const priorityOptions = [
    "All Priorities",
    "Critical",
    "High",
    "Medium",
    "Low",
  ];

  const [issueForm, setIssueForm] = useState({
    title: "",
    description: "",
    project: "",
    priority: "",
    assignee: "",
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredIssues = mockIssues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(normalizedQuery) ||
      issue.description.toLowerCase().includes(normalizedQuery) ||
      issue.project.toLowerCase().includes(normalizedQuery);

    const matchesStatus =
      issue.status === selectedStatus || selectedStatus === "All Status";

    const matchesPriority =
      selectedPriority === "All Priorities" ||
      issue.priority === selectedPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleCreateIssue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newIssue = {
      id: crypto.randomUUID(),
      title: issueForm.title.trim(),
      description: issueForm.description.trim(),
      project: issueForm.project,
      priority: issueForm.priority as Issue["priority"],
      status: "Open" as const,
      assignee: issueForm.assignee,
      createdAt: Date.now(),
    };
    setMockIssues((prev) => [newIssue, ...prev]);
    setIssueForm({
      title: "",
      description: "",
      project: "",
      priority: "",
      assignee: "",
    });
    setIsIssueModalOpen(false);
  };

  const handleStatusChange = (issueId: string, newStatus: Issue["status"]) => {
    setMockIssues((prev) =>
      prev.map((issue) => {
        if (issue.id === issueId) {
          return {
            ...issue,
            status: newStatus,
          };
        }
        return issue;
      }),
    );
  };

  return (
    <>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-2xl">Issues</h2>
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search issues..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm text-bp-navy outline-none transition focus:border-bp-slate focus:ring-2 focus:ring-bp-slate/10"
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsPriorityOpen(false);
                  setIsStatusOpen((prev) => !prev);
                }}
                className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-bp-charcoal transition hover:bg-gray-50 sm:w-40"
              >
                <span className="flex items-center gap-2 truncate">
                  <Filter size={16} />
                  {selectedStatus}
                </span>

                <ChevronDown
                  size={15}
                  className={`shrink-0 transition-transform ${
                    isStatusOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isStatusOpen && (
                <div className="absolute right-0 top-full z-50  mt-2 w-48 rounded-lg border p-3 border-gray-200 bg-white py-1 shadow-lg">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => {
                        setSelectedStatus(status);
                        setIsStatusOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm transition hover:bg-gray-100 ${
                        selectedStatus === status
                          ? "bg-gray-100 font-semibold text-bp-navy"
                          : "text-gray-600"
                      }`}
                    >
                      {status}

                      {selectedStatus === status && (
                        <Check size={15} className="text-bp-slate" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Priority and Create Issue */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full">
              <button
                type="button"
                onClick={() => {
                  setIsStatusOpen(false);
                  setIsPriorityOpen((prev) => !prev);
                }}
                className="w-full flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-bp-charcoal transition hover:bg-gray-50 "
              >
                <span className="flex items-center gap-2">
                  <Flag size={16} />
                  {selectedPriority}
                </span>
                <ChevronDown
                  size={15}
                  className={`${isPriorityOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isPriorityOpen && (
                <div className="absolute right-0 top-full z-50  mt-2 w-48 rounded-lg border p-3 border-gray-200 bg-white py-1 shadow-lg">
                  {priorityOptions.map((status) => (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPriority(status);
                        setIsPriorityOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm transition hover:bg-gray-100   ${
                        selectedPriority === status
                          ? "bg-gray-100 font-semibold text-bp-navy"
                          : "text-gray-600"
                      }`}
                    >
                      {status}
                      {selectedPriority === status && (
                        <Check size={15} className="text-bp-slate" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsIssueModalOpen((prev) => !prev)}
              className="flex items-center justify-center gap-2 rounded-lg bg-bp-navy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-bp-charcoal sm:w-40"
            >
              <Plus size={16} />
              Create Issue
            </button>
          </div>

          {/* issue */}
          <div className="mt-5 space-y-3">
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => (
                <div
                  onClick={() => navigate(`/issues/${issue.id}`)}
                  key={issue.id}
                  className="rounded-xl border border-gray-200 bg-white p-4 cursor-pointer transition hover:border-bp-slate"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="font-semibold text-bp-navy">
                        {issue.title}
                      </h2>
                      <p className="mt-1 text-sm text-bp-charcoal">
                        {issue.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                          issue.priority === "Critical"
                            ? "bg-red-100 text-red-700"
                            : issue.priority === "High"
                              ? "bg-orange-100 text-orange-700"
                              : issue.priority === "Medium"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {issue.priority}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 ">
                    <select
                      onClick={(e) => e.stopPropagation()}
                      value={issue.status}
                      onChange={(e) =>
                        handleStatusChange(
                          issue.id,
                          e.target.value as Issue["status"],
                        )
                      }
                      className={`w-full md:w-auto  rounded-md px-3 focus:outline-none py-1 text-xs font-medium border border-gray-200`}
                    >
                      {statusOptions.map((status) => (
                        <option
                          value={status}
                          
                        >
                         
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                      <span>{issue.project}</span>
                      <span>·</span>
                      <span>{issue.assignee}</span>
                    </div>

                    <span className="text-xs text-gray-400">
                      Created {new Date(issue.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex min-h-75 w-full items-center justify-center text-center">
                <div>
                  <h2 className="text-lg font-semibold text-bp-charcoal">
                    No matching issues
                  </h2>
                  <p className="mt-2 text-sm text-gray-400">
                    Try adjusting your search to find what you're looking for.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {isIssueModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-gray-200 bg-white p-6 shadow-xl">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-bp-navy">
                  Create a new issue
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Report a bug or issue in your project.
                </p>
              </div>

              <form onSubmit={handleCreateIssue} className="space-y-4">
                {/* Issue Title */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="issueTitle"
                    className="text-sm font-semibold text-bp-navy"
                  >
                    Issue Title *
                  </label>

                  <input
                    type="text"
                    value={issueForm.title}
                    onChange={(e) =>
                      setIssueForm({ ...issueForm, title: e.target.value })
                    }
                    id="issueTitle"
                    name="issueTitle"
                    required
                    placeholder="Enter issue title"
                    className="h-10 w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-bp-slate"
                  />
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="issueDesc"
                    className="text-sm font-semibold text-bp-navy"
                  >
                    Description *
                  </label>

                  <textarea
                    id="issueDesc"
                    value={issueForm.description}
                    onChange={(e) =>
                      setIssueForm({
                        ...issueForm,
                        description: e.target.value,
                      })
                    }
                    name="issueDesc"
                    required
                    placeholder="Describe the issue..."
                    className="h-24 w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-bp-slate"
                  />
                </div>

                {/* Project */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="project"
                    className="text-sm font-semibold text-bp-navy"
                  >
                    Project *
                  </label>

                  <select
                    value={issueForm.project}
                    onChange={(e) =>
                      setIssueForm({ ...issueForm, project: e.target.value })
                    }
                    id="project"
                    name="project"
                    required
                    defaultValue=""
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none transition focus:border-bp-slate"
                  >
                    <option value="" disabled>
                      Select a project
                    </option>

                    {projects.map((project) => (
                      <option key={project.id} value={project.name}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="priority"
                    className="text-sm font-semibold text-bp-navy"
                  >
                    Priority *
                  </label>

                  <select
                    value={issueForm.priority}
                    onChange={(e) =>
                      setIssueForm({ ...issueForm, priority: e.target.value })
                    }
                    id="priority"
                    name="priority"
                    required
                    defaultValue=""
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none transition focus:border-bp-slate"
                  >
                    <option value="" disabled>
                      Select priority
                    </option>

                    {["Critical", "High", "Medium", "Low"].map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Assignee */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="assignee"
                    className="text-sm font-semibold text-bp-navy"
                  >
                    Assignee
                  </label>

                  <select
                    value={issueForm.assignee}
                    onChange={(e) =>
                      setIssueForm({ ...issueForm, assignee: e.target.value })
                    }
                    id="assignee"
                    name="assignee"
                    defaultValue=""
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none transition focus:border-bp-slate"
                  >
                    <option value="">Unassigned</option>
                    {["Vishal", "Rahul", "Aman"].map((member) => (
                      <option key={member} value={member}>
                        {member}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsIssueModalOpen(false)}
                    className="h-10 rounded-lg border border-gray-300 px-5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="h-10 rounded-lg bg-bp-navy px-5 text-sm font-medium text-white transition hover:bg-bp-charcoal"
                  >
                    Create Issue
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Issues;
