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

  const getMockDate = (monthsAgo: number, day: number) => {
    const now = new Date();

    return new Date(
      now.getFullYear(),
      now.getMonth() - monthsAgo,
      day,
    ).getTime();
  };

  const [mockIssues, setMockIssues] = useState<Issue[]>([
    {
      id: "1",
      title: "Login button not responding",
      description:
        "Login button does not respond after entering valid credentials.",
      project: "BugPilot",
      priority: "Critical",
      status: "Open",
      assignee: "Vishal",
      createdAt: getMockDate(0, 12),
    },
    {
      id: "2",
      title: "Interview session crashes on refresh",
      description:
        "Refreshing the page causes the active interview session to crash.",
      project: "Preply",
      priority: "High",
      status: "In Progress",
      assignee: "Rahul",
      createdAt: getMockDate(0, 8),
    },
    {
      id: "3",
      title: "Profile image not loading",
      description:
        "Uploaded profile images display a broken image placeholder.",
      project: "ChatNow",
      priority: "Medium",
      status: "Resolved",
      assignee: "Aman",
      createdAt: getMockDate(0, 4),
    },
    {
      id: "4",
      title: "AI debugger response timeout",
      description:
        "Analysis requests occasionally exceed the expected response time.",
      project: "BugPilot",
      priority: "High",
      status: "Open",
      assignee: "Vishal",
      createdAt: getMockDate(0, 2),
    },
    {
      id: "5",
      title: "Socket connection drops unexpectedly",
      description:
        "Users disconnect from active conversations without receiving an error.",
      project: "ChatNow",
      priority: "Critical",
      status: "Resolved",
      assignee: "Rahul",
      createdAt: getMockDate(1, 24),
    },
    {
      id: "6",
      title: "Incorrect interview score calculation",
      description:
        "Final interview scores do not match the individual question scores.",
      project: "Preply",
      priority: "High",
      status: "Resolved",
      assignee: "Aman",
      createdAt: getMockDate(1, 18),
    },
    {
      id: "7",
      title: "Dashboard statistics not updating",
      description:
        "Dashboard metrics remain unchanged after modifying an issue.",
      project: "BugPilot",
      priority: "Medium",
      status: "In Progress",
      assignee: "Vishal",
      createdAt: getMockDate(1, 12),
    },
    {
      id: "8",
      title: "Missing empty state illustration",
      description:
        "The repository page displays blank space when no repositories exist.",
      project: "BugPilot",
      priority: "Low",
      status: "Open",
      assignee: "Aman",
      createdAt: getMockDate(1, 5),
    },
    {
      id: "9",
      title: "Duplicate chat messages",
      description:
        "Some messages appear twice after reconnecting to the server.",
      project: "ChatNow",
      priority: "High",
      status: "Resolved",
      assignee: "Rahul",
      createdAt: getMockDate(2, 26),
    },
    {
      id: "10",
      title: "OTP verification failure",
      description:
        "Valid OTP codes are occasionally rejected during registration.",
      project: "ChatNow",
      priority: "Critical",
      status: "Resolved",
      assignee: "Vishal",
      createdAt: getMockDate(2, 21),
    },
    {
      id: "11",
      title: "Incorrect issue priority badge color",
      description: "Medium priority issues display the incorrect badge color.",
      project: "BugPilot",
      priority: "Low",
      status: "Resolved",
      assignee: "Aman",
      createdAt: getMockDate(2, 17),
    },
    {
      id: "12",
      title: "Interview timer continues after completion",
      description:
        "The interview timer remains active after submitting the final answer.",
      project: "Preply",
      priority: "Medium",
      status: "In Progress",
      assignee: "Rahul",
      createdAt: getMockDate(2, 10),
    },
    {
      id: "13",
      title: "Unauthorized project access",
      description:
        "Users can access projects without appropriate workspace permissions.",
      project: "BugPilot",
      priority: "Critical",
      status: "Resolved",
      assignee: "Vishal",
      createdAt: getMockDate(2, 3),
    },
    {
      id: "14",
      title: "Chat history fails to load",
      description: "Previous conversations remain stuck on the loading screen.",
      project: "ChatNow",
      priority: "High",
      status: "Resolved",
      assignee: "Rahul",
      createdAt: getMockDate(3, 25),
    },
    {
      id: "15",
      title: "AI feedback formatting issue",
      description:
        "Interview feedback contains inconsistent spacing and formatting.",
      project: "Preply",
      priority: "Low",
      status: "Open",
      assignee: "Aman",
      createdAt: getMockDate(3, 19),
    },
    {
      id: "16",
      title: "Repository URL validation failure",
      description:
        "Valid GitHub repository URLs are rejected by the connection form.",
      project: "BugPilot",
      priority: "Medium",
      status: "Resolved",
      assignee: "Vishal",
      createdAt: getMockDate(3, 13),
    },
    {
      id: "17",
      title: "Message timestamp inconsistency",
      description:
        "Chat timestamps display incorrect local time for some users.",
      project: "ChatNow",
      priority: "Medium",
      status: "Resolved",
      assignee: "Aman",
      createdAt: getMockDate(3, 6),
    },
    {
      id: "18",
      title: "Issue editing modal closes unexpectedly",
      description:
        "The editing modal closes before changes are successfully saved.",
      project: "BugPilot",
      priority: "High",
      status: "Resolved",
      assignee: "Rahul",
      createdAt: getMockDate(4, 27),
    },
    {
      id: "19",
      title: "Interview question generation failure",
      description:
        "Question generation occasionally returns an empty response.",
      project: "Preply",
      priority: "Critical",
      status: "Resolved",
      assignee: "Vishal",
      createdAt: getMockDate(4, 20),
    },
    {
      id: "20",
      title: "Search results not filtering correctly",
      description:
        "Issue search returns unrelated results for exact title matches.",
      project: "BugPilot",
      priority: "Medium",
      status: "Resolved",
      assignee: "Aman",
      createdAt: getMockDate(4, 11),
    },
    {
      id: "21",
      title: "Notification badge remains visible",
      description:
        "Unread notification badge remains visible after opening messages.",
      project: "ChatNow",
      priority: "Low",
      status: "Resolved",
      assignee: "Rahul",
      createdAt: getMockDate(5, 23),
    },
    {
      id: "22",
      title: "Interview history page loading slowly",
      description:
        "The history page takes longer than expected to display past sessions.",
      project: "Preply",
      priority: "Medium",
      status: "Resolved",
      assignee: "Aman",
      createdAt: getMockDate(5, 16),
    },
    {
      id: "23",
      title: "Workspace navigation broken",
      description:
        "Sidebar navigation does not update the active route correctly.",
      project: "BugPilot",
      priority: "High",
      status: "Resolved",
      assignee: "Vishal",
      createdAt: getMockDate(5, 9),
    },
    {
      id: "24",
      title: "Dark mode preference not persisted",
      description: "Theme preferences reset after restarting the application.",
      project: "ChatNow",
      priority: "Low",
      status: "Resolved",
      assignee: "Rahul",
      createdAt: getMockDate(5, 3),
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
