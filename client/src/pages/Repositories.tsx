import {
  CheckCircle2,
  CircleAlert,
  GitBranch,
  GitPullRequestCreate,
  Link,
  PlugZap,
  Plus,
  Search,
  Trash2,
  Unlink,
  Unlink2,
  Unplug,
} from "lucide-react";
import { useEffect, useState, type ChangeEvent } from "react";
import { FaGithub } from "react-icons/fa";
import { PiGithubLogoDuotone } from "react-icons/pi";

const Repositories = () => {
  const [repositories, setRepositories] = useState([
    {
      id: "1",
      name: "BugPilot",
      owner: "visty-exe",
      visibility: "Private",
      branch: "main",
      language: "TypeScript",
      connected: true,
    },
    {
      id: "2",
      name: "Preply",
      owner: "visty-exe",
      visibility: "Private",
      branch: "main",
      language: "JavaScript",
      connected: true,
    },
    {
      id: "3",
      name: "ChatNow",
      owner: "visty-exe",
      visibility: "Public",
      branch: "master",
      language: "JavaScript",
      connected: false,
    },
  ]);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast.message) return;
    const timer = setTimeout(() => {
      setToast({ message: "", type: "success" });
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.message, toast.type]);
  const connectedRepositories = repositories.filter(
    (repo) => repo.connected === true,
  );
  const disconnectedRepositories = repositories.filter(
    (repo) => repo.connected === false,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const filteredRepositories = repositories.filter((repo) => {
    const query = searchQuery.toLowerCase().trim();

    return (
      repo.name.toLowerCase().includes(query) ||
      repo.owner.toLowerCase().includes(query) ||
      repo.language.toLowerCase().includes(query)
    );
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingRepoId, setDeletingRepoId] = useState<string | null>(null);
  const [repoform, setRepoform] = useState({
    url: "",
    branch: "main",
    visibility: "",
  });

  const handleRepoformChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setRepoform({
      ...repoform,
      [e.target.name]: e.target.value,
    });
  };
  const handleConnectRepository = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = repoform.url.trim();
    const match = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/);
    if (!match) {
      showToast("Please enter a valid GitHub repository URL","error");
      return;
    }

    const owner = match[1];
    const name = match[2].replace(/\.git$/, "");

    const alreadyExists = repositories.some(
      (repo) =>
        repo.name.toLowerCase() === name.toLowerCase() &&
        repo.owner.toLowerCase() === owner.toLowerCase(),
    );

    if (alreadyExists) {
      showToast("Repository already exists", "error");
      return;
    }
    const newRepository = {
      id: crypto.randomUUID(),
      name,
      owner,
      visibility: repoform.visibility,
      branch: repoform.branch.trim() || "main",
      language: "Unknown",
      connected: true,
    };

    setRepositories((prev) => [newRepository, ...prev]);
    showToast("Repository connected successfully", "success");
    setRepoform({
      url: "",
      branch: "main",
      visibility: "",
    });

    setIsModalOpen(false);
  };
  const handleDisconnect = (id: string) => {
    setRepositories((prev) =>
      prev.map((repo) => {
        if (repo.id === id) {
          return { ...repo, connected: false };
        }
        return repo;
      }),
    );
    showToast("Repository disconnected", "success");
  };
  const handleReconnect = (id: string) => {
    setRepositories((prev) =>
      prev.map((repo) => {
        if (repo.id === id) {
          return { ...repo, connected: true };
        }
        return repo;
      }),
    );
    showToast("Repository reconnected", "success");
  };

  const handleDeleteRepository = (id: string) => {
    setRepositories((prev) => prev.filter((repo) => repo.id !== id));
    showToast("Repository deleted successfully", "success");
  };
  const deleting = repositories.find((repo) => repo.id === deletingRepoId);
  return (
    <>
      <div className="px-4 space-y-6">
        {/* Header */}
        <div className="flex justify-between">
          <div className="">
            <h2 className="font-bold text-bp-navy text-2xl">Repositories</h2>
            <p className="text-sm text-bp-slate">
              Connect and manage your GitHub repositories.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center rounded-lg px-3 py-2 bg-bp-navy text-white hover:bg-bp-charcoal cursor-pointer transition gap-2"
          >
            <Plus size={18} /> Connect Repository
          </button>
        </div>

        {/* cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Total Repositories */}
          <div className="min-w-0 rounded-lg border border-gray-200 p-4 bg-white">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-bp-slate truncate">
                  Total Repositories
                </p>
                <h2 className="mt-1 text-xl font-semibold text-bp-navy">
                  {repositories.length}
                </h2>
              </div>
              <GitPullRequestCreate
                size={22}
                className="shrink-0 text-bp-slate"
              />
            </div>
          </div>

          {/* Connected */}
          <div className="min-w-0 rounded-lg border border-gray-200 p-4 bg-white">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-bp-slate">Connected</p>
                <h2 className="mt-1 text-xl font-semibold text-bp-navy">
                  {connectedRepositories.length}
                </h2>
              </div>
              <GitBranch size={22} className="shrink-0 text-bp-slate" />
            </div>
          </div>

          {/* Disconnected */}
          <div className="min-w-0 rounded-lg border border-gray-200 p-4 bg-white">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-bp-slate">Disconnected</p>
                <h2 className="mt-1 text-xl font-semibold text-bp-navy">
                  {disconnectedRepositories.length}
                </h2>
              </div>
              <Unplug size={22} className="shrink-0 text-bp-slate" />
            </div>
          </div>
        </div>

        {/* Repositories */}

        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-bp-navy text-lg">Your Repositories</h2>
          <div className="relative">
            <Search className="absolute text-bp-slate m-3 " size={19} />
            <input
              className="border border-gray-200 rounded-lg w-full py-2 px-10 focus:outline-none"
              type="search"
              placeholder="search your repositories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {filteredRepositories.length > 0 ? (
            filteredRepositories.map((repo) => (
              <div
                className="p-4 rounded-lg border border-gray-200"
                key={repo.id}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <FaGithub size={27} />
                    <div>
                      <h2 className="font-bold">
                        {repo.owner} / {repo.name}
                      </h2>
                      <p className="text-sm text-bp-charcoal">
                        {repo.visibility} · {repo.language} · {repo.branch}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center justify-center">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium  ${
                        repo.connected
                          ? "bg-bp-navy text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {repo.connected ? "Connected" : "Disconnected"}
                    </span>
                    {repo.connected ? (
                      <button
                        aria-label="Disconnect Repository"
                        onClick={() => handleDisconnect(repo.id)}
                        className="bg-gray-200 p-1 rounded-lg text-gray-600 cursor-pointer transition hover:bg-gray-300"
                        title="Disconnect Repository "
                      >
                        <Unlink size={15} />
                      </button>
                    ) : (
                      <button
                        aria-label="Reconnect Repository"
                        onClick={() => handleReconnect(repo.id)}
                        className="bg-bp-navy p-1 rounded-lg text-white cursor-pointer transition hover:opacity-80"
                        title="Reconnect Repository"
                      >
                        <Link size={15} />
                      </button>
                    )}
                    <button
                      onClick={() => setDeletingRepoId(repo.id)}
                      className="p-1 rounded-lg cursor-pointer transition hover:opacity-80 bg-gray-200 text-gray-600"
                      title="Delete Repository"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center gap-2   bg-white py-12">
              <PiGithubLogoDuotone size={42} className="text-bp-slate" />

              <h2 className="text-base font-semibold text-bp-navy">
                No repositories found
              </h2>

              <p className="text-sm text-bp-slate text-center">
                We can't find what you're looking for. Please try modifying your
                search.
              </p>
            </div>
          )}
        </div>

        {isModalOpen && (
          <div className=" inset-0 fixed bg-black/40 p-4 z-50 flex items-center justify-center">
            <div className="w-full max-w-lg rounded-xl border border-gray-200 bg-white p-6 shadow-xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-bp-navy">
                  Connect Repository
                </h2>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="cursor-pointer text-bp-slate hover:text-bp-navy"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleConnectRepository} className="space-y-5">
                <div className="flex gap-2 flex-col">
                  <label htmlFor="url" className="font-semibold ">
                    Enter url
                  </label>
                  <input
                    required
                    value={repoform.url}
                    onChange={(e) => handleRepoformChange(e)}
                    className="focus:outline-none border border-gray-400 rounded-lg p-2"
                    type="url"
                    name="url"
                    id="url"
                    placeholder="Enter repository url"
                  />
                </div>

                <div className="flex gap-2 flex-col">
                  <label htmlFor="branch" className="font-semibold ">
                    Default Branch
                  </label>
                  <input
                    required
                    value={repoform.branch}
                    onChange={(e) => handleRepoformChange(e)}
                    className="focus:outline-none border border-gray-400 rounded-lg p-2"
                    type="text"
                    name="branch"
                    id="branch"
                    placeholder="Enter default branch"
                  />
                </div>

                <div className="flex gap-2 flex-col">
                  <label htmlFor="visibility" className="font-semibold ">
                    Select Visibility
                  </label>
                  <select
                    required
                    value={repoform.visibility}
                    name="visibility"
                    id="visibility"
                    onChange={(e) => handleRepoformChange(e)}
                    className="cursor-pointer focus:outline-none border border-gray-400 rounded-lg p-2"
                  >
                    <option value="" disabled>
                      Select visibility
                    </option>
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                  </select>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-3 bg-bp-navy p-3 rounded-lg text-white hover:bg-bp-charcoal cursor-pointer transition mt-5"
                  >
                    Connect Repository
                    <PlugZap />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {deleting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl space-y-6 ">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-bp-navy text-lg">
                  {deleting.name}
                </h2>
                <p className="text-sm text-bp-charcoal">
                  Confirmation Required
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex gap-2 items-center ">
                  <Trash2 size={20} />
                  <h2 className="font-bold text-bp-navy text-xl">
                    Delete this Repository?
                  </h2>
                </div>
                <p className="text-sm text-bp-charcoal">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-bp-navy">
                    {deleting.name}
                  </span>
                  ? This action cannot be undone.
                </p>

                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setDeletingRepoId(null)}
                    type="button"
                    className="cursor-pointer rounded-lg border border-gray-300 p-2 px-5 text-gray-900 "
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      handleDeleteRepository(deleting.id);
                      setDeletingRepoId(null);
                    }}
                    type="button"
                    className="cursor-pointer rounded-lg p-2  transition text-white px-5 bg-bp-navy hover:bg-bp-charcoal"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {toast.message && (
          <div
            className={`fixed right-6 top-6 z-100 flex items-center gap-3 rounded-lg boreder px-4 py-3 shadow-lg ${
              toast.type === "success"
                ? "border-green-200 bg-white text-green-700"
                : "border-red-200 bg-white text-red-700"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 size={19} />
            ) : (
              <CircleAlert size={19} />
            )}

            <p className="text-sm font-medium">{toast.message}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Repositories;
