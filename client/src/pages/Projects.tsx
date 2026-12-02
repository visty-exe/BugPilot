import {
  Edit,
  FolderKanban,
  ListFilter,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";

type Project = {
  id: string;
  name: string;
  description: string;
  repositoryUrl: string;
  status: "Active" | "Completed";
  issues: number;
  members: number;
};

const Projects = () => {
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "BugPilot",
      description: "AI-powered bug tracking and debugging platform.",
      repositoryUrl: "",
      status: "Active",
      issues: 12,
      members: 3,
    },
    {
      id: "2",
      name: "Preply",
      description: "AI interview and placement preparation platform.",
      repositoryUrl: "",
      status: "Active",
      issues: 8,
      members: 2,
    },
    {
      id: "3",
      name: "ChatNow",
      description: "Real-time messaging application.",
      repositoryUrl: "https://chatnow.com",
      status: "Completed",
      issues: 0,
      members: 2,
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Create Project
  const handleCreateProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const newProject: Project = {
      id: crypto.randomUUID(),
      name: formData.get("pName")?.toString().trim() || "",
      description: formData.get("pDescription")?.toString() || "",
      repositoryUrl: formData.get("pUrl")?.toString() || "",
      status: "Active",
      issues: 0,
      members: 1,
    };

    setProjects((prev) => [...prev, newProject]);

    form.reset();
    setIsModalOpen(false);
  };

  // Delete Project
  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  // Edit project
  const handleEditProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const updatedProject = {
      name: formData.get("pName")?.toString().trim() || "",
      description: formData.get("pDescription")?.toString() || "",
      repositoryUrl: formData.get("pUrl")?.toString() || "",
    };

    setProjects((prev) =>
      prev.map((project) =>
        project.id === editingProject?.id
          ? { ...project, ...updatedProject }
          : project,
      ),
    );
  };

  // Search Projects
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5">
        <div>
          <h2 className="text-lg font-bold text-bp-navy">Projects</h2>
          <p className="text-sm text-bp-charcoal">
            Manage and track your development projects.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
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

        <button className="ml-3 mt-5 flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-bp-navy transition hover:bg-gray-50">
          <ListFilter size={18} className="text-bp-slate" />
          Filter
        </button>
      </div>

      {/* Project Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-bp-slate/50 hover:shadow-md"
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
                  onClick={() => handleDeleteProject(project.id)}
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Status Badge */}
              <div className="mt-4 flex items-center">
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
                  onClick={() => {
                    setEditingProject(project);
                    setIsModalOpen(true);
                  }}
                  title="Delete project"
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-black/10 hover:text-bp-navy"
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
                  onClick={() => window.open(project.repositoryUrl, "_blank")}
                  className="text-sm font-medium text-bp-slate transition hover:text-bp-navy"
                >
                  View Project →
                </button>
              </div>
            </div>
          ))
        ) : search.trim() ? (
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
              onClick={() => setIsModalOpen(true)}
              className="mt-5 flex items-center gap-2 rounded-lg bg-bp-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-bp-slate"
            >
              <Plus size={18} />
              Create Project
            </button>
          </div>
        )}
      </div>

      {/* Create Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              title="Close modal"
              className="absolute right-4 top-4 flex size-8 cursor-pointer items-center justify-center rounded-lg bg-bp-charcoal/70 text-white transition hover:bg-bp-charcoal"
            >
              <X size={18} />
            </button>

            <h2 className="text-xl font-bold text-bp-navy">
              Create New Project
            </h2>

            <form
              onSubmit={handleCreateProject}
              className="mt-5 flex flex-col gap-3"
            >
              {/* Project Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="pName" className="font-bold text-lg">
                  Project Name
                </label>

                <input
                  type="text"
                  name="pName"
                  id="pName"
                  value={editingProject?.name}
                  onChange={(e) =>
                    setEditingProject((prev) =>
                      prev ? { ...prev, name: e.target.value } : prev,
                    )
                  }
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
                  value={editingProject?.description}
                  onChange={(e) =>
                    setEditingProject((prev) =>
                      prev ? { ...prev, description: e.target.value } : prev,
                    )
                  }
                  name="pDescription"
                  id="pDescription"
                  className="h-30 w-full resize-none rounded-lg border border-gray-300 p-4 outline-none focus:border-gray-600"
                />
              </div>

              {/* Repository URL */}
              <div className="flex flex-col gap-2">
                <label htmlFor="pUrl" className="font-bold text-lg">
                  Repository URL
                </label>

                <input
                  value={editingProject?.repositoryUrl}
                  onChange={(e) => {
                    setEditingProject((prev) =>
                      prev ? { ...prev, repositoryUrl: e.target.value } : prev,
                    );
                  }}
                  type="url"
                  name="pUrl"
                  id="pUrl"
                  className="h-10 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-gray-600"
                />
              </div>

              <button
                type="submit"
                className="h-10 w-full cursor-pointer rounded-lg bg-bp-navy px-4 text-white transition hover:bg-bp-charcoal"
              >
                Create Project
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
