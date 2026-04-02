import { Bell, PlusCircle, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GradientButton from "../components/GradientButton";
import ProjectCard from "../components/ProjectCard";
import Sidebar, { MobileMenuButton } from "../components/Sidebar";
import { Skeleton } from "../components/ui/skeleton";
import { useApp } from "../context/AppContext";

export default function DashboardPage() {
  const { user, projects, deleteProject } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  if (!user) {
    navigate("/auth");
    return null;
  }

  const filtered = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.style.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteProject(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0D0D0F" }}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header
          className="sticky top-0 z-30 flex items-center justify-between px-6 py-4"
          style={{
            background: "rgba(13,13,15,0.95)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex items-center gap-3">
            <MobileMenuButton onClick={() => setSidebarOpen(true)} />
            <h1 className="text-xl font-bold">My Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            >
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
                }}
              >
                {user.initials}
              </div>
              <span className="hidden md:block text-sm font-medium">
                {user.name}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold">
                Welcome back, {user.name.split(" ")[0]} 👋
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                You have{" "}
                {projects.filter((p) => p.status === "Processing").length}{" "}
                videos processing
              </p>
            </div>
            <GradientButton
              onClick={() => navigate("/new-project")}
              className="gap-2 shrink-0"
            >
              <PlusCircle size={16} /> New Project
            </GradientButton>
          </div>

          <div className="relative mb-6">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search projects by name or style..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            />
          </div>

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Recent Projects</h3>
            <span className="text-xs text-muted-foreground">
              {filtered.length} project{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="glass-card rounded-2xl overflow-hidden">
                  <Skeleton
                    className="h-40 w-full"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  />
                  <div className="p-4 space-y-2">
                    <Skeleton
                      className="h-4 w-3/4"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    />
                    <Skeleton
                      className="h-3 w-1/2"
                      style={{ background: "rgba(255,255,255,0.04)" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(124,58,237,0.15)" }}
              >
                <PlusCircle size={28} style={{ color: "#A78BFA" }} />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {search ? "No matching projects" : "No projects yet"}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {search
                  ? "Try a different search term"
                  : "Create your first cartoon video now"}
              </p>
              {!search && (
                <GradientButton
                  onClick={() => navigate("/new-project")}
                  className="gap-2"
                >
                  <PlusCircle size={16} /> Create First Project
                </GradientButton>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((project) => (
                <div key={project.id} className="relative">
                  {deleteConfirm === project.id && (
                    <div className="absolute inset-0 z-10 glass-card rounded-2xl flex flex-col items-center justify-center gap-3 p-6">
                      <p className="text-sm font-semibold text-center">
                        Delete &ldquo;{project.name}&rdquo;?
                      </p>
                      <p className="text-xs text-muted-foreground text-center">
                        This cannot be undone.
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setDeleteConfirm(null)}
                          className="px-4 py-2 text-xs rounded-lg border border-white/15 hover:bg-white/5 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project.id)}
                          className="px-4 py-2 text-xs rounded-lg font-medium text-white transition-colors"
                          style={{ background: "#DC2626" }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                  <ProjectCard project={project} onDelete={handleDelete} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
