import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";

export interface MockUser {
  name: string;
  email: string;
  initials: string;
  avatar?: string;
}

export type ProjectStatus = "Complete" | "Processing" | "Draft";

export interface Project {
  id: string;
  name: string;
  style: string;
  status: ProjectStatus;
  date: string;
  thumbnailGradient: string;
  settings?: ProjectSettings;
}

export interface ProjectSettings {
  colorPalette: string;
  lineThickness: string;
  shadingStyle: string;
  preserveFacial: boolean;
  bgTransform: string;
  resolution: string;
  format: string;
}

export interface WizardState {
  videoName?: string;
  videoSize?: string;
  selectedStyle?: string;
  settings: ProjectSettings;
}

interface AppContextType {
  user: MockUser | null;
  projects: Project[];
  wizard: WizardState;
  login: () => Promise<void>;
  logout: () => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  updateWizard: (updates: Partial<WizardState>) => void;
  resetWizard: () => void;
}

const defaultSettings: ProjectSettings = {
  colorPalette: "Vibrant",
  lineThickness: "Medium",
  shadingStyle: "Soft",
  preserveFacial: true,
  bgTransform: "Artistic",
  resolution: "1080p",
  format: "MP4",
};

const mockProjects: Project[] = [
  {
    id: "1",
    name: "City Drive Adventure",
    style: "Anime",
    status: "Complete",
    date: "Mar 28, 2026",
    thumbnailGradient:
      "linear-gradient(135deg, #1a1040 0%, #4C1D95 50%, #0891B2 100%)",
  },
  {
    id: "2",
    name: "Birthday Party Memories",
    style: "2D Cartoon",
    status: "Complete",
    date: "Mar 22, 2026",
    thumbnailGradient:
      "linear-gradient(135deg, #0f172a 0%, #7C3AED 60%, #EC4899 100%)",
  },
  {
    id: "3",
    name: "Vacation Highlights",
    style: "Pixar 3D",
    status: "Processing",
    date: "Apr 1, 2026",
    thumbnailGradient:
      "linear-gradient(135deg, #0c1a2e 0%, #1D4ED8 50%, #06B6D4 100%)",
  },
  {
    id: "4",
    name: "Family Reunion 2024",
    style: "Watercolor",
    status: "Draft",
    date: "Mar 15, 2026",
    thumbnailGradient:
      "linear-gradient(135deg, #1a0a2e 0%, #9333EA 50%, #F59E0B 100%)",
  },
  {
    id: "5",
    name: "Concert Night",
    style: "Comic Book",
    status: "Complete",
    date: "Mar 10, 2026",
    thumbnailGradient:
      "linear-gradient(135deg, #0f0f0f 0%, #DC2626 50%, #F59E0B 100%)",
  },
];

const mockUser: MockUser = {
  name: "Alex Rivera",
  email: "alex@example.com",
  initials: "AR",
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [wizard, setWizard] = useState<WizardState>({
    settings: { ...defaultSettings },
  });

  const login = useCallback(async () => {
    await new Promise((r) => setTimeout(r, 1500));
    setUser(mockUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const addProject = useCallback((project: Project) => {
    setProjects((prev) => [project, ...prev]);
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updateWizard = useCallback((updates: Partial<WizardState>) => {
    setWizard((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetWizard = useCallback(() => {
    setWizard({ settings: { ...defaultSettings } });
  }, []);

  return (
    <AppContext.Provider
      value={{
        user,
        projects,
        wizard,
        login,
        logout,
        addProject,
        deleteProject,
        updateWizard,
        resetWizard,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
