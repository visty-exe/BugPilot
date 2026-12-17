
import {
  useContext,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Calendar,
  FolderKanban,
  Flag,
  CircleDot,
  Hash,
  Edit,
  Trash2,
} from "lucide-react";

import { ProjectContext, type Issue } from "../context/ProjectContext";

const IssueDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("IssueDetails must be used within ProjectProvider");
  }

  const { mockIssues, setMockIssues } = context;

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null);

  const initialFormData = {
    title: "",
    description: "",
    project: "",
    priority: "Medium" as Issue["priority"],
    assignee: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const issue = mockIssues.find((item) => item.id === id);

  const openEditModal = (issue: Issue) => {
    setEditingIssue(issue);

    setFormData({
      title: issue.title,
      description: issue.description,
      project: issue.project,
      priority: issue.priority,
      assignee: issue.assignee,
    });

    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    setEditingIssue(null);
    setFormData(initialFormData);
  };

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditIssue = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingIssue || !formData.title.trim()) return;

    setMockIssues((prev) =>
      prev.map((item) =>
        item.id === editingIssue.id
          ? {
              ...item,
              ...formData,
              title: formData.title.trim(),
              description: formData.description.trim(),
              project: formData.project.trim(),
              assignee: formData.assignee.trim(),
            }
          : item,
      ),
    );

    closeEditModal();
  };

  const handleDeleteIssue = () => {
    if (!issue) return;

    setMockIssues((prev) =>
      prev.filter((item) => item.id !== issue.id),
    );

    setIsDeleteOpen(false);
    navigate("/issues");
  };

  if (!issue) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <h2 className="text-xl font-semibold text-bp-navy">
          Issue not found
        </h2>

        <p className="text-sm text-gray-500">
          The issue you're looking for doesn't exist.
        </p>

        <button
          onClick={() => navigate("/issues")}
          className="rounded-lg bg-bp-navy px-4 py-2 text-sm text-white transition hover:bg-bp-slate"
        >
          Back to Issues
        </button>
      </div>
    );
  }

  const priorityStyles: Record<Issue["priority"], string> = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-gray-100 text-gray-600",
  };

  const statusStyles: Record<Issue["status"], string> = {
    Open: "bg-blue-100 text-blue-700",
    "In Progress": "bg-purple-100 text-purple-700",
    Resolved: "bg-green-100 text-green-700",
  };

  return (
    <>
      <div className="space-y-6">
        {/* Back Navigation */}
        <button
          onClick={() => navigate("/issues")}
          className="flex items-center gap-2 text-sm text-bp-slate transition hover:text-bp-navy"
        >
          <ArrowLeft size={16} />
          Back to Issues
        </button>

        {/* Issue Header */}
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-2">
              <h1 className="break-words text-2xl font-bold text-bp-navy">
                {issue.title}
              </h1>

              <p className="text-sm text-gray-500">
                Reported in {issue.project} · Created{" "}
                {new Date(issue.createdAt).toLocaleDateString()}
              </p>
            </div>

            <span className="w-fit rounded-md bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              #{issue.id.slice(0, 8)}
            </span>
          </div>

          {/* Issue Badges and Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md px-3 py-1 text-xs font-medium ${priorityStyles[issue.priority]}`}
            >
              {issue.priority}
            </span>

            <span
              className={`rounded-md px-3 py-1 text-xs font-medium ${statusStyles[issue.status]}`}
            >
              {issue.status}
            </span>

            <span className="rounded-md bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              {issue.project}
            </span>

            <button
              type="button"
              onClick={() => openEditModal(issue)}
              title="Edit Issue"
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-bp-navy"
            >
              <Edit size={18} />
            </button>

            <button
              type="button"
              title="Delete Issue"
              onClick={() => setIsDeleteOpen(true)}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Main Content and Sidebar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Description */}
            <section className="space-y-3 rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-bp-navy">
                Description
              </h2>

              <p className="whitespace-pre-wrap text-sm leading-7 text-bp-charcoal">
                {issue.description || "No description provided."}
              </p>
            </section>

            {/* Activity */}
            <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-bp-navy">
                Activity
              </h2>

              <div className="flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-bp-slate">
                  <User size={19} />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-bp-navy">
                    Issue reported
                  </p>

                  <p className="text-xs text-gray-400">
                    {new Date(issue.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Issue Information Sidebar */}
          <aside className="h-fit space-y-5 rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-lg font-semibold text-bp-navy">
              Issue Information
            </h2>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CircleDot size={18} className="mt-0.5 text-bp-slate" />

                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Status</p>
                  <p className="text-sm font-medium text-bp-navy">
                    {issue.status}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Flag size={18} className="mt-0.5 text-bp-slate" />

                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Priority</p>
                  <p className="text-sm font-medium text-bp-navy">
                    {issue.priority}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User size={18} className="mt-0.5 text-bp-slate" />

                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Assignee</p>
                  <p className="text-sm font-medium text-bp-navy">
                    {issue.assignee || "Unassigned"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FolderKanban size={18} className="mt-0.5 text-bp-slate" />

                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Project</p>
                  <p className="text-sm font-medium text-bp-navy">
                    {issue.project}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar size={18} className="mt-0.5 text-bp-slate" />

                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Created</p>
                  <p className="text-sm font-medium text-bp-navy">
                    {new Date(issue.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Hash size={18} className="mt-0.5 text-bp-slate" />

                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Issue ID</p>
                  <p className="break-all text-sm font-medium text-bp-navy">
                    {issue.id}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Edit Issue Modal */}
        {isEditOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-bp-navy">
                  Edit Issue
                </h2>

                <button
                  type="button"
                  onClick={closeEditModal}
                  className="text-gray-400 transition hover:text-bp-navy"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleEditIssue} className="space-y-4">
                {/* Title */}
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Title
                  </label>

                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-bp-slate"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-bp-slate"
                  />
                </div>

                {/* Project */}
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Project
                  </label>

                  <input
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-bp-slate"
                  />
                </div>

                {/* Priority */}
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Priority
                  </label>

                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-bp-slate"
                  >
                    {(["Critical", "High", "Medium", "Low"] as const).map(
                      (priority) => (
                        <option key={priority} value={priority}>
                          {priority}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                {/* Assignee */}
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Assignee
                  </label>

                  <input
                    name="assignee"
                    value={formData.assignee}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-bp-slate"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-bp-navy px-4 py-2 text-sm text-white transition hover:bg-bp-slate"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-gray-900">
              Delete Issue?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to delete this issue? This action cannot
              be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsDeleteOpen(false)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteIssue}
                className="rounded-lg bg-bp-navy px-4 py-2 text-sm text-white transition hover:bg-bp-charcoal"
              >
                Delete Issue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default IssueDetails;
