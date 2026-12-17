
import {
  createContext,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
} from "react";

export type Project = {
  id: string;
  name: string;
  description: string;
  repositoryUrl: string;
  status: "Active" | "Completed";
  issues: number;
  members: number;
  createdAt: number;
};

export type Issue = {
  id: string;
  title: string;
  description: string;
  project: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Resolved";
  assignee: string;
  createdAt: number;
};

export type ProjectContextType = {
  projects: Project[];
  setProjects: Dispatch<SetStateAction<Project[]>>;
  mockIssues: Issue[];
  setMockIssues: Dispatch<SetStateAction<Issue[]>>;
};

export const ProjectContext = createContext<ProjectContextType | null>(null);

type ProjectProviderProps = {
  children: ReactNode;
};

export const ProjectProvider = ({ children }: ProjectProviderProps) => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "BugPilot",
      description: "AI-powered bug tracking and debugging platform.",
      repositoryUrl: "",
      status: "Active",
      issues: 12,
      members: 3,
      createdAt: new Date("2016-10-01").getTime(),
    },
    {
      id: "3",
      name: "ChatNow",
      description: "Real-time messaging application.",
      repositoryUrl: "https://github.com/visty-exe/Real-Time-Chat-App",
      status: "Completed",
      issues: 0,
      members: 2,
      createdAt: new Date("2016-05-01").getTime(),
    },
    {
      id: "2",
      name: "Preply",
      description: "Interview Preparation Platform",
      repositoryUrl: "https://github.com/visty-exe/preply",
      status: "Completed",
      issues: 0,
      members: 2,
      createdAt: new Date("2017-10-01").getTime(),
    },
  ]);

  const [mockIssues, setMockIssues] = useState<Issue[]>([
    {
      id: "1",
      title: "Login button not responding",
      description:
        "The login button does not respond when users enter valid credentials and click the login button. The expected behavior is that the application should validate the credentials, authenticate the user, and redirect them to the dashboard. However, nothing happens after clicking the button. No loading indicator or error message is displayed. This issue affects the entire login flow and prevents users from accessing their accounts. The issue appears consistently across multiple attempts and needs investigation.",
      project: "BugPilot",
      priority: "Critical",
      status: "Open",
      assignee: "Vishal",
      createdAt: Date.now(),
    },
    {
      id: "2",
      title: "Interview session crashes on refresh",
      description:
        "The interview session crashes after refreshing the page. Users lose their current interview progress and are unable to continue from where they left off. The application should preserve the active session and restore the interview state after a page refresh. This issue needs investigation around session persistence, state restoration, and API synchronization.",
      project: "Preply",
      priority: "High",
      status: "In Progress",
      assignee: "Rahul",
      createdAt: Date.now() - 86400000,
    },
    {
      id: "3",
      title: "Profile image not loading",
      description:
        "The user profile image fails to load on the profile page. Instead of displaying the uploaded image, the application shows a broken image placeholder. This may be related to the image URL, server response, or file storage configuration. The profile should display the correct uploaded image and provide a fallback when the image is unavailable.",
      project: "ChatNow",
      priority: "Medium",
      status: "Resolved",
      assignee: "Aman",
      createdAt: Date.now() - 172800000,
    },
  ]);

  return (
    <ProjectContext.Provider
      value={{
        mockIssues,
        projects,
        setProjects,
        setMockIssues,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export default ProjectProvider;
