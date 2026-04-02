import {
  ArrowLeft,
  Check,
  Download,
  Pause,
  Play,
  Save,
  Share2,
} from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GradientButton from "../components/GradientButton";
import { useApp } from "../context/AppContext";
import type { Project } from "../context/AppContext";

export default function PreviewPage() {
  const { user, wizard, addProject, resetWizard } = useApp();
  const navigate = useNavigate();
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState(wizard.settings.format || "MP4");
  const [saved, setSaved] = useState(false);

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText("https://cartoonai.studio/share/abc123")
      .catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (saved) {
      navigate("/dashboard");
      return;
    }
    const newProject: Project = {
      id: Date.now().toString(),
      name: wizard.videoName?.replace(/\.[^.]+$/, "") || "Untitled Project",
      style: wizard.selectedStyle || "2D Cartoon",
      status: "Complete",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      thumbnailGradient:
        "linear-gradient(135deg, #0f172a 0%, #7C3AED 60%, #06B6D4 100%)",
      settings: wizard.settings,
    };
    addProject(newProject);
    resetWizard();
    setSaved(true);
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  const s = wizard.settings;

  return (
    <div className="min-h-screen" style={{ background: "#0D0D0F" }}>
      <header
        className="sticky top-0 z-30 flex items-center justify-between px-6 py-4"
        style={{
          background: "rgba(13,13,15,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/new-project")}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-xl font-bold">Preview &amp; Export</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate("/new-project")}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-white/10 hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground"
          >
            Edit Settings
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video panels */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-semibold">Side-by-Side Comparison</h2>
            <div className="grid grid-cols-2 gap-4">
              {/* Original */}
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-white/5">
                  <span className="text-xs font-semibold text-muted-foreground">
                    ORIGINAL
                  </span>
                </div>
                <div
                  className="relative"
                  style={{
                    background:
                      "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
                    aspectRatio: "16/9",
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setPlaying(!playing)}
                      className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                    >
                      {playing ? (
                        <Pause size={20} className="text-white" />
                      ) : (
                        <Play size={20} className="text-white ml-1" />
                      )}
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <div
                      className="h-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.2)" }}
                    >
                      <div
                        className="h-full w-1/3 rounded-full"
                        style={{ background: "#fff" }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-white/60">0:12</span>
                      <span className="text-xs text-white/60">0:35</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cartoon output */}
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-white/5">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#A78BFA" }}
                  >
                    CARTOON OUTPUT
                  </span>
                </div>
                <div
                  className="relative"
                  style={{
                    background:
                      "linear-gradient(135deg, #1a1040 0%, #4C1D95 50%, #0891B2 100%)",
                    aspectRatio: "16/9",
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setPlaying(!playing)}
                      className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                    >
                      {playing ? (
                        <Pause size={20} className="text-white" />
                      ) : (
                        <Play size={20} className="text-white ml-1" />
                      )}
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <div
                      className="h-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.2)" }}
                    >
                      <div
                        className="h-full w-1/3 rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #7C3AED, #06B6D4)",
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-white/60">0:12</span>
                      <span className="text-xs text-white/60">0:35</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-4">Style Summary</h3>
              <div className="space-y-2.5">
                {[
                  ["Style", wizard.selectedStyle || "2D Cartoon"],
                  ["Color Palette", s.colorPalette],
                  ["Line Thickness", s.lineThickness],
                  ["Shading", s.shadingStyle],
                  ["Resolution", s.resolution],
                  ["Format", s.format],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold mb-3">Export</h3>
              <div className="flex gap-2 mb-3">
                {["MP4", "GIF", "WebM"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormat(f)}
                    className="flex-1 py-2 rounded-lg text-xs font-medium transition-all"
                    style={
                      format === f
                        ? {
                            background: "rgba(124,58,237,0.3)",
                            color: "#A78BFA",
                            border: "1px solid rgba(124,58,237,0.5)",
                          }
                        : {
                            background: "rgba(255,255,255,0.05)",
                            color: "#9CA3AF",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }
                    }
                  >
                    {f}
                  </button>
                ))}
              </div>
              <GradientButton className="w-full gap-2">
                <Download size={15} /> Download {format}
              </GradientButton>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border border-white/10 hover:bg-white/5 transition-all duration-150 text-muted-foreground hover:text-foreground"
            >
              {copied ? (
                <Check size={15} style={{ color: "#22D3EE" }} />
              ) : (
                <Share2 size={15} />
              )}
              {copied ? "Link copied!" : "Copy Share Link"}
            </button>

            <GradientButton className="w-full gap-2" onClick={handleSave}>
              {saved ? <Check size={15} /> : <Save size={15} />}
              {saved ? "Saved! Redirecting..." : "Save to Dashboard"}
            </GradientButton>
          </div>
        </div>
      </div>
    </div>
  );
}
