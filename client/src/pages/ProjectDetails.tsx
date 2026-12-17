import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  AlertOctagonIcon,
  ArrowLeft,
  ArrowUpRight,
  Bug,
  Calendar,
  ExternalLink,
  FolderKanban,
  GitBranch,
  GitPullRequestCreate,
  Pencil,
  Trash2,
} from "lucide-react";
import { ProjectContext } from "../context/ProjectContext";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("ProjectDetails must be used within ProjectProvider");
  }

  const { projects, mockIssues } = context;

  const project = projects.find((project) => project.id === id);
  const projectIssues = mockIssues.filter(
    (issue) => issue.project === project?.name,
  );
  const issueCount = projectIssues.length;
  if (!project) {
    return (
      <div className="flex min-h-75 flex-col items-center justify-center text-center">
        <FolderKanban size={40} className="text-bp-slate" />

        <h2 className="mt-4 text-xl font-bold text-bp-navy">
          Project not found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          The project you're looking for doesn't exist.
        </p>

        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="mt-5 flex items-center gap-2 rounded-lg bg-bp-navy px-4 py-2.5 text-sm font-medium text-white transition hover:bg-bp-slate"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate("/projects")}
        className="flex cursor-pointer items-center gap-2 text-sm font-medium text-bp-slate transition hover:text-bp-navy"
      >
        <ArrowLeft size={18} />
        Back to Projects
      </button>
      {/* Project Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bp-navy text-white">
            <FolderKanban size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-bp-navy">{project.name}</h1>

            <p className="mt-2 text-sm leading-6 text-bp-charcoal">
              {project.description}
            </p>
            <p className="flex gap-1 items-center text-sm text-bp-charcoal mt-3">
              <Calendar size={18} />
              <span>
                Created on: {new Date(project.createdAt).toDateString()}{" "}
              </span>
            </p>
          </div>
        </div>

        {/* Project Status */}
        <div className="flex items-center gap-1">
          <button
            onClick={() =>
              navigate("/projects", { state: { editProjectId: project.id } })
            }
            type="button"
            title="Edit project"
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg  bg-white text-bp-slate transition hover:border-bp-slate hover:bg-gray-50 hover:text-bp-navy"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() =>
              navigate("/projects", { state: { deleteId: project.id } })
            }
            type="button"
            title="Delete project"
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg  text-gray-400 transition hover:bg-red-50 hover:text-red-600 "
          >
            <Trash2 size={16} />
          </button>
          <span
            className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
              project.status === "Active"
                ? "bg-green-50 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>
      {/* Project Information */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Status</p>
          <p className="mt-2 font-semibold text-bp-navy">{project.status}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Issues</p>
          <p className="mt-2 font-semibold text-bp-navy">{issueCount}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Members</p>
          <p className="mt-2 font-semibold text-bp-navy">{project.members}</p>
        </div>
      </div>
      {/* Recent Issues */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-bp-navy">Recent Issues</h2>

          <button
            type="button"
            onClick={() => navigate("/issues")}
            className="cursor-pointer text-sm font-medium text-bp-slate hover:text-bp-navy"
          >
            View All
          </button>
        </div>

        {projectIssues.length > 0 ? (
          <div className="mt-4 space-y-3">
            {projectIssues.map((issue) => (
              <div
                key={issue.id}
                onClick={() => navigate(`/issues/${issue.id}`)}
                className="cursor-pointer rounded-lg border border-gray-200 p-4 transition hover:bg-gray-50"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium text-gray-900">{issue.title}</h3>

                  <span className="text-xs text-gray-500">{issue.status}</span>
                </div>

                <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                  <span>{issue.priority}</span>
                  <span>•</span>
                  <span>{issue.assignee || "Unassigned"}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <Bug size={28} className="mx-auto text-bp-slate" />
            <h3 className="mt-3 font-medium text-bp-navy">
              No issues reported yet
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Issues linked to this project will appear here.
            </p>
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() =>
              navigate("/issues", {
                state: {
                  openCreateIssue: true,
                  projectName: project.name,
                },
              })
            }
            className="flex items-center gap-2 rounded-lg bg-bp-navy p-2 text-white transition hover:bg-bp-charcoal"
          >
            <GitPullRequestCreate size={18} />
            Create Issue
          </button>
        </div>
      </div>
      {/* Connected Repository */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-bp-navy">
            Connected Repository
          </h2>

          <span
            className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
              project.repositoryUrl
                ? "bg-green-50 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {project.repositoryUrl ? "Connected" : "Not Connected"}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-bp-slate">
              <GitBranch size={22} />
            </div>

            <div className="min-w-0">
              <h3 className="font-medium text-bp-navy">GitHub Repository</h3>

              {project.repositoryUrl ? (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center gap-1 break-all text-sm text-bp-slate underline decoration-dotted underline-offset-4 transition hover:text-bp-navy"
                >
                  {project.repositoryUrl}
                  <ArrowUpRight size={16} className="shrink-0" />
                </a>
              ) : (
                <p className="mt-1 text-sm text-gray-400">
                  No repository connected to this project.
                </p>
              )}
            </div>
          </div>

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open repository"
              className="shrink-0 rounded-lg p-2 text-bp-slate transition hover:bg-gray-100 hover:text-bp-navy"
            >
              <ExternalLink size={19} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
