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

export type ProjectContextType = {
  projects: Project[];
  setProjects: Dispatch<SetStateAction<Project[]>>;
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
      createdAt: 1/10/2016,
    },
    
    {
      id: "3",
      name: "ChatNow",
      description: "Real-time messaging application.",
      repositoryUrl: "https://github.com/visty-exe/Real-Time-Chat-App",
      status: "Completed",
      issues: 0,
      members: 2,
      createdAt: 1/10/2017,
    },
  ]);
  return (
    <ProjectContext.Provider value={{ projects, setProjects }}>
      {children}
    </ProjectContext.Provider>

      );
};
