import {
  Edit,
  FolderKanban,
  ListFilter,
  Plus,
  Search,
  Trash2,
  X,
  ArrowUpDown,
} from "lucide-react";

import { useEffect } from "react";
import { useNavigate, useLocation, replace } from "react-router-dom";
import { useContext, useState } from "react";
import { ProjectContext } from "../context/ProjectContext";
import type { Project } from "../context/ProjectContext";

type ProjectForm = {
  name: string;
  description: string;
  repositoryUrl: string;
};

const emptyForm: ProjectForm = {
  name: "",
  description: "",
  repositoryUrl: "",
};

const Projects = () => {
  const [search, setSearch] = useState("");
  const location = useLocation();

  // const [projects, setProjects] = useState<Project[]>();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Active" | "Completed"
  >("All");
  const [formData, setFormData] = useState<ProjectForm>(emptyForm);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "name-asc" | "name-desc">(
    "newest",
  );
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("Projects must be used within ProjectProvider");
  }

  const { projects, setProjects } = context;

  // Open Create Modal
  const openCreateModal = () => {
    setEditingProject(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setSortBy("newest");
  };

  // Open Edit Modal
  const openEditModal = (project: Project) => {
    setEditingProject(project);

    setFormData({
      name: project.name,
      description: project.description,
      repositoryUrl: project.repositoryUrl,
    });

    setIsModalOpen(true);
  };

  // Handle Form Input Changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create Project
  const handleCreateProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newProject: Project = {
      id: crypto.randomUUID(),
      name: formData.name.trim(),
      description: formData.description,
      repositoryUrl: formData.repositoryUrl,
      status: "Active",
      issues: 0,
      members: 1,
      createdAt: Date.now(),
    };

    setProjects((prev) => [...prev, newProject]);
    closeModal();
  };

  // Edit Project
  const handleEditProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingProject) return;

    setProjects((prev) =>
      prev.map((project) =>
        project.id === editingProject.id
          ? {
              ...project,
              ...formData,
              name: formData.name.trim(),
            }
          : project,
      ),
    );

    closeModal();
  };

  // Close Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
    setFormData(emptyForm);
  };

  // Delete Project
  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  // Search Projects
  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (statusFilter === "All" || project.status === statusFilter),
  );

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === "name-desc") {
      return b.name.localeCompare(a.name);
    }

    if (sortBy === "newest") {
      return b.createdAt - a.createdAt;
    }

    return 0;
  });

  useEffect(() => {
    const id = location.state?.editProjectId;
    if (!id) return;
    const project = projects.find((project) => project.id === id);
    if (project) {
      openEditModal(project);
    }
    navigate("/projects", { replace: true, state: null });
  }, [location.state, projects, navigate]);

  useEffect(() => {
    const id = location.state?.deleteId;
    if (!id) return;
    const project = projects.find((project) => project.id === id);
    if (project) {
      setDeleting(project);
    }
    navigate("/projects", { replace: true, state: null });
  }, [navigate, projects, location.state]);
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5">
        <div>
          <h1 className="text-lg font-bold text-bp-navy">
            Projects ({projects.length})
          </h1>
          <p className="text-sm text-bp-charcoal">
            Manage and track your development projects.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="cursor-pointer rounded-lg bg-bp-navy px-4 py-3 text-sm font-medium text-white transition hover:bg-bp-slate"
        >
          <span className="flex items-center gap-2">
            <Plus size={18} />
            Create Project
          </span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-3">
        <div className="relative mt-5 flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search projects..."
            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-bp-slate"
          />
        </div>

        {/* Filter Dropdown Wrapper */}
        <div className="relative mt-5">
          <button
            onClick={() => {
              setIsFilterOpen((prev) => !prev);
              setIsSortOpen(false);
            }}
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50"
          >
            <ListFilter size={18} className="text-bp-slate" />
            Filter: {statusFilter}
          </button>

          {isFilterOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
              <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Filter by status
              </p>

              {(["All", "Active", "Completed"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(status);
                    setIsFilterOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-gray-100 ${
                    statusFilter === status
                      ? "bg-gray-100 font-semibold text-bp-navy"
                      : "text-gray-600"
                  }`}
                >
                  {status === "All" ? "All Projects" : status}
                  {statusFilter === status && (
                    <span className="text-bp-slate"></span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* SortBy dropdown */}
        <div className="relative mt-5">
          <button
            onClick={() => {
              setIsSortOpen((prev) => !prev);
              setIsFilterOpen(false);
            }}
            type="button"
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50"
          >
            <ArrowUpDown size={18} className="text-bp-slate" />
            Sort By:{" "}
            {sortBy === "newest"
              ? "Newest First"
              : sortBy === "name-asc"
                ? "Name (A–Z)"
                : "Name (Z–A)"}
          </button>
          {isSortOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-52 bg-white p-2 shadow-lg rounded-lg border border-gray-200">
              <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                SORT BY
              </p>

              {(["newest", "name-asc", "name-desc"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setSortBy(status);
                    setIsSortOpen(false);
                  }}
                  className={` flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-gray-100  ${
                    sortBy === status
                      ? "bg-gray-100 font-semibold text-bp-navy"
                      : "text-gray-600"
                  }`}
                >
                  {status === "newest"
                    ? "Newest First"
                    : status === "name-asc"
                      ? "Name (A–Z)"
                      : "Name (Z–A)"}
                </button>
              ))}
            </div>
          )}
        </div>

        {(search.trim() || statusFilter !== "All" || sortBy !== "newest") && (
          <button
            type="button"
            className="mt-5 flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50 "
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Project Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sortedProjects.length > 0 ? (
          sortedProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                    navigate(`/projects/${project.id}`);
                  }}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-bp-slate/50 hover:shadow-md cursor-pointer"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bp-navy text-white">
                    <FolderKanban size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-bp-navy">
                      {project.name}
                    </h2>
                    <p className="text-xs text-gray-400">Project</p>
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  type="button"
                  title="Delete project"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleting(project);
                  }}
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Status and Edit */}
              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    project.status === "Active"
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {project.status}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditModal(project);
                  }}
                  title="Edit project"
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-bp-navy"
                >
                  <Edit size={18} />
                </button>
              </div>

              {/* Description */}
              <p className="mt-4 min-h-10 text-sm leading-6 text-gray-500">
                {project.description}
              </p>

              {/* Card Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <p className="text-xs text-gray-400">Issues</p>
                  <p className="mt-1 font-semibold text-bp-navy">
                    {project.issues}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Members</p>
                  <p className="mt-1 font-semibold text-bp-navy">
                    {project.members}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    navigate(`/projects/${project.id}`);
                  }}
                  className="text-sm font-medium text-bp-slate transition hover:text-bp-navy cursor-pointer"
                >
                  View Project →
                </button>
              </div>
            </div>
          ))
        ) : search.trim() || statusFilter !== "All" ? (
          /* No Search Results */
          <div className="flex min-h-75 w-full items-center justify-center text-center md:col-span-2 xl:col-span-3">
            <div>
              <h2 className="text-lg font-semibold text-bp-charcoal">
                No matching projects
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                Try adjusting your search to find what you're looking for.
              </p>
            </div>
          </div>
        ) : (
          /* No Projects */
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center md:col-span-2 xl:col-span-3">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100">
              <FolderKanban size={28} className="text-bp-slate" />
            </div>

            <h2 className="text-lg font-bold text-bp-navy">No projects yet</h2>

            <p className="mt-2 max-w-sm text-sm text-bp-charcoal">
              Create your first project to start tracking bugs and managing your
              development workflow.
            </p>

            <button
              type="button"
              onClick={openCreateModal}
              className="mt-5 flex items-center gap-2 rounded-lg bg-bp-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-bp-slate"
            >
              <Plus size={18} />
              Create Project
            </button>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={closeModal}
              title="Close modal"
              className="absolute right-4 top-4 flex size-8 cursor-pointer items-center justify-center rounded-lg bg-bp-charcoal/70 text-white transition hover:bg-bp-charcoal"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-bold text-bp-navy">
              {editingProject ? "Edit Project" : "Create New Project"}
            </h2>

            <form
              onSubmit={
                editingProject ? handleEditProject : handleCreateProject
              }
              className="mt-5 flex flex-col gap-3"
            >
              {/* Project Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="pName" className="font-bold text-lg">
                  Project Name
                </label>

                <input
                  type="text"
                  name="name"
                  id="pName"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-gray-600"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <label htmlFor="pDescription" className="font-bold text-lg">
                  Description
                </label>

                <textarea
                  name="description"
                  id="pDescription"
                  value={formData.description}
                  onChange={handleChange}
                  className="h-30 w-full resize-none rounded-lg border border-gray-300 p-4 outline-none focus:border-gray-600"
                />
              </div>

              {/* Repository URL */}
              <div className="flex flex-col gap-2">
                <label htmlFor="pUrl" className="font-bold text-lg">
                  Repository URL
                </label>

                <input
                  type="url"
                  name="repositoryUrl"
                  id="pUrl"
                  value={formData.repositoryUrl}
                  onChange={handleChange}
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-gray-600"
                />
              </div>

              <button
                type="submit"
                className="h-10 w-full cursor-pointer rounded-lg bg-bp-navy px-4 text-white transition hover:bg-bp-charcoal"
              >
                {editingProject ? "Save Changes" : "Create Project"}
              </button>
            </form>
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          {/* Confirmation Modal */}
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-bp-navy">BugPilot</h2>

              <span className=" px-3 py-1 text-xs font-medium text-bp-charcoal">
                Confirmation Required
              </span>
            </div>

            {/* Confirmation Message */}
            <div className="mt-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Trash2 size={20} className="text-bp-navy" />

                <h2 className="text-xl font-bold text-bp-navy">
                  Delete this project?
                </h2>
              </div>

              <p className="text-sm leading-6 text-gray-500">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-bp-navy">
                  {deleting.name}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleting(null)}
                type="button"
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-bp-charcoal transition hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  handleDeleteProject(deleting.id);
                  setDeleting(null);
                }}
                className="cursor-pointer rounded-lg bg-bp-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-bp-slate"
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
