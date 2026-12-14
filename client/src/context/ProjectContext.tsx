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
      createdAt: new Date("2016-10-01").getTime()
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
      description: "Interview Prepration Platform",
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
      description: "Login button does not respond when clicked.",
      project: "BugPilot",
      priority: "Critical",
      status: "Open",
      assignee: "Vishal",
      createdAt: Date.now(),
    },
    {
      id: "2",
      title: "Interview session crashes on refresh",
      description: "The interview session crashes after refreshing the page.",
      project: "Preply",
      priority: "High",
      status: "In Progress",
      assignee: "Rahul",
      createdAt: Date.now() - 86400000,
    },
    {
      id: "3",
      title: "Profile image not loading",
      description: "User profile image fails to load.",
      project: "ChatNow",
      priority: "Medium",
      status: "Resolved",
      assignee: "Aman",
      createdAt: Date.now() - 172800000,
    },
  ]);

  return (
    <ProjectContext.Provider value={{ mockIssues,projects, setProjects,setMockIssues }}>
      {children}
    </ProjectContext.Provider>
  );
};
