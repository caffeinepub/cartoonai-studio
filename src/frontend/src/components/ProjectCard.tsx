import { Download, Eye, Trash2 } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import type { Project } from "../context/AppContext";

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
}

const statusColorsFixed: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  Complete: {
    bg: "rgba(6,182,212,0.15)",
    text: "#22D3EE",
    border: "rgba(6,182,212,0.3)",
  },
  Processing: {
    bg: "rgba(245,158,11,0.15)",
    text: "#FBBF24",
    border: "rgba(245,158,11,0.3)",
  },
  Draft: {
    bg: "rgba(107,114,128,0.15)",
    text: "#9CA3AF",
    border: "rgba(107,114,128,0.3)",
  },
};

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const navigate = useNavigate();
  const sc = statusColorsFixed[project.status] || statusColorsFixed.Draft;

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden card-hover cursor-pointer group"
      style={{ background: "rgba(20, 21, 27, 0.85)" }}
    >
      {/* Thumbnail */}
      <div className="relative h-40 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: project.thumbnailGradient }}
        />
        {/* Decorative elements */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
            <Eye size={24} className="text-white/60" />
          </div>
        </div>
        {/* Status badge */}
        <div
          className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{
            background: sc.bg,
            color: sc.text,
            border: `1px solid ${sc.border}`,
          }}
        >
          {project.status}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-sm text-foreground leading-tight">
          {project.name}
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          {project.style} · {project.date}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-1 mt-3">
          <button
            type="button"
            onClick={() => navigate("/preview")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/8 transition-all duration-150"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <Eye size={13} />
            Preview
          </button>
          <button
            type="button"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <Download size={13} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(project.id)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 transition-colors ml-auto"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
