import {
  Check,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Film,
  Play,
} from "lucide-react";
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import GradientButton from "../components/GradientButton";
import Sidebar, { MobileMenuButton } from "../components/Sidebar";
import { useApp } from "../context/AppContext";

const steps = ["Upload Video", "Choose Style", "Customize & Generate"];

const styleOptions = [
  {
    id: "2D Cartoon",
    desc: "Classic animated look with bold outlines",
    gradient: "linear-gradient(135deg, #0f172a 0%, #7C3AED 60%, #EC4899 100%)",
  },
  {
    id: "Anime",
    desc: "Japanese anime style with vibrant colors",
    gradient: "linear-gradient(135deg, #1a1040 0%, #4C1D95 50%, #0891B2 100%)",
  },
  {
    id: "Pixar 3D",
    desc: "Soft 3D rendering with rounded shapes",
    gradient: "linear-gradient(135deg, #0c1a2e 0%, #1D4ED8 50%, #06B6D4 100%)",
  },
  {
    id: "Comic Book",
    desc: "High contrast with halftone dot effects",
    gradient: "linear-gradient(135deg, #0f0f0f 0%, #DC2626 50%, #F59E0B 100%)",
  },
  {
    id: "Hand-Drawn Sketch",
    desc: "Pencil sketch with textured strokes",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #4B5563 50%, #D1D5DB 100%)",
  },
  {
    id: "Watercolor",
    desc: "Soft brush strokes with color bleeding",
    gradient: "linear-gradient(135deg, #1a0a2e 0%, #9333EA 50%, #F59E0B 100%)",
  },
];

function PillOption({
  options,
  value,
  onChange,
}: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150"
          style={
            value === opt
              ? {
                  background:
                    "linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(6,182,212,0.2) 100%)",
                  border: "1px solid rgba(124,58,237,0.5)",
                  color: "#A78BFA",
                }
              : {
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#9CA3AF",
                }
          }
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function ToggleRow({
  checked,
  onChange,
  label,
}: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className="w-11 h-6 rounded-full transition-all duration-200 relative"
        style={{
          background: checked
            ? "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)"
            : "rgba(255,255,255,0.1)",
        }}
      >
        <span
          className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-200"
          style={{ transform: checked ? "translateX(20px)" : "translateX(0)" }}
        />
      </button>
    </div>
  );
}

export default function NewProjectPage() {
  const { user, wizard, updateWizard } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      updateWizard({
        videoName: file.name,
        videoSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateWizard({
        videoName: file.name,
        videoSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      });
    }
  };

  const handleSimulateFile = () => {
    updateWizard({
      videoName: "my_video_clip.mp4",
      videoSize: "48.3 MB",
    });
  };

  const canNext = [!!wizard.videoName, !!wizard.selectedStyle, true];

  const handleNext = () => {
    if (step < 2) setStep((prev) => prev + 1);
    else navigate("/processing");
  };

  const s = wizard.settings;

  return (
    <div className="flex min-h-screen" style={{ background: "#0D0D0F" }}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 lg:ml-64">
        <header
          className="sticky top-0 z-30 flex items-center gap-3 px-6 py-4"
          style={{
            background: "rgba(13,13,15,0.95)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <MobileMenuButton onClick={() => setSidebarOpen(true)} />
          <h1 className="text-xl font-bold">New Project</h1>
        </header>

        <div className="max-w-2xl mx-auto px-4 py-8">
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-10">
            {steps.map((label, i) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                    style={
                      i < step
                        ? {
                            background:
                              "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
                            color: "#fff",
                          }
                        : i === step
                          ? {
                              background: "rgba(124,58,237,0.3)",
                              border: "2px solid #7C3AED",
                              color: "#A78BFA",
                            }
                          : {
                              background: "rgba(255,255,255,0.07)",
                              border: "1px solid rgba(255,255,255,0.1)",
                              color: "#6B7280",
                            }
                    }
                  >
                    {i < step ? <Check size={14} /> : i + 1}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:block ${i === step ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="flex-1 h-px mx-3"
                    style={{
                      background:
                        i < step
                          ? "linear-gradient(90deg, #7C3AED, #06B6D4)"
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Step content */}
          <div className="glass-card rounded-2xl p-6 md:p-8">
            {/* STEP 1: Upload */}
            {step === 0 && (
              <div className="animate-fade-in-up">
                <h2 className="text-xl font-bold mb-2">Upload Your Video</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Drag and drop or click to select a video file
                </p>

                {wizard.videoName ? (
                  <div className="space-y-4">
                    <div
                      className="rounded-xl overflow-hidden relative"
                      style={{
                        background:
                          "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                        aspectRatio: "16/9",
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                          <Play size={24} className="text-white ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 h-1 rounded-full bg-white/10">
                        <div
                          className="h-full w-0 rounded-full"
                          style={{
                            background:
                              "linear-gradient(90deg, #7C3AED, #06B6D4)",
                          }}
                        />
                      </div>
                    </div>
                    <div
                      className="flex items-center gap-3 p-4 rounded-xl"
                      style={{
                        background: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.2)",
                      }}
                    >
                      <Film size={18} style={{ color: "#A78BFA" }} />
                      <div>
                        <p className="text-sm font-medium">
                          {wizard.videoName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {wizard.videoSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="ml-auto text-xs text-muted-foreground hover:text-foreground"
                        onClick={() =>
                          updateWizard({
                            videoName: undefined,
                            videoSize: undefined,
                          })
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        fileInputRef.current?.click();
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleFileDrop}
                    className="cursor-pointer rounded-xl p-12 text-center transition-all duration-200"
                    style={{
                      border: `2px dashed ${dragging ? "#7C3AED" : "rgba(255,255,255,0.12)"}`,
                      background: dragging
                        ? "rgba(124,58,237,0.08)"
                        : "rgba(255,255,255,0.02)",
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: "rgba(124,58,237,0.15)" }}
                    >
                      <CloudUpload size={28} style={{ color: "#A78BFA" }} />
                    </div>
                    <p className="font-semibold mb-1">
                      Drag and drop your video here
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      or click to browse files
                    </p>
                    <div className="flex justify-center gap-2">
                      {["MP4", "MOV", "AVI", "WebM"].map((ext) => (
                        <span
                          key={ext}
                          className="px-2 py-1 rounded text-xs text-muted-foreground"
                          style={{ background: "rgba(255,255,255,0.06)" }}
                        >
                          {ext}
                        </span>
                      ))}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={handleFileSelect}
                    />
                  </div>
                )}

                {!wizard.videoName && (
                  <button
                    type="button"
                    onClick={handleSimulateFile}
                    className="w-full mt-3 text-xs text-muted-foreground hover:text-foreground py-2 transition-colors"
                  >
                    Use demo video instead
                  </button>
                )}
              </div>
            )}

            {/* STEP 2: Choose Style */}
            {step === 1 && (
              <div className="animate-fade-in-up">
                <h2 className="text-xl font-bold mb-2">Choose Your Style</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Select the cartoon style for your video
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {styleOptions.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => updateWizard({ selectedStyle: st.id })}
                      className={`rounded-xl overflow-hidden text-left transition-all duration-200 ${wizard.selectedStyle === st.id ? "style-card-selected" : "card-hover"}`}
                      style={{
                        border:
                          wizard.selectedStyle === st.id
                            ? "2px solid #7C3AED"
                            : "1px solid rgba(255,255,255,0.1)",
                        background: "rgba(20,21,27,0.9)",
                      }}
                    >
                      <div
                        className="h-24 relative"
                        style={{ background: st.gradient }}
                      >
                        {wizard.selectedStyle === st.id && (
                          <div
                            className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ background: "#7C3AED" }}
                          >
                            <Check size={12} className="text-white" />
                          </div>
                        )}
                      </div>
                      <div className="p-3">
                        <p className="text-sm font-semibold">{st.id}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {st.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Customize */}
            {step === 2 && (
              <div className="animate-fade-in-up">
                <h2 className="text-xl font-bold mb-2">
                  Customize Your Output
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Fine-tune your cartoon settings before generating
                </p>
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold mb-3">Color Palette</p>
                    <PillOption
                      options={["Vibrant", "Muted", "Monochrome"]}
                      value={s.colorPalette}
                      onChange={(v) =>
                        updateWizard({ settings: { ...s, colorPalette: v } })
                      }
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-3">Line Thickness</p>
                    <PillOption
                      options={["Thin", "Medium", "Bold"]}
                      value={s.lineThickness}
                      onChange={(v) =>
                        updateWizard({ settings: { ...s, lineThickness: v } })
                      }
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-3">Shading Style</p>
                    <PillOption
                      options={["Flat", "Soft", "Hard"]}
                      value={s.shadingStyle}
                      onChange={(v) =>
                        updateWizard({ settings: { ...s, shadingStyle: v } })
                      }
                    />
                  </div>
                  <div className="border-t border-white/5 pt-4">
                    <ToggleRow
                      checked={s.preserveFacial}
                      onChange={(v) =>
                        updateWizard({ settings: { ...s, preserveFacial: v } })
                      }
                      label="Preserve Facial Expressions"
                    />
                    <ToggleRow
                      checked={true}
                      onChange={() => {}}
                      label="Background Transformation"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-3">
                      Background Style
                    </p>
                    <PillOption
                      options={["Simplify", "Artistic", "Keep Original"]}
                      value={s.bgTransform}
                      onChange={(v) =>
                        updateWizard({ settings: { ...s, bgTransform: v } })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold mb-2">
                        Output Resolution
                      </p>
                      <select
                        value={s.resolution}
                        onChange={(e) =>
                          updateWizard({
                            settings: { ...s, resolution: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-xl text-sm border border-white/10 focus:outline-none focus:border-purple-500/50 text-foreground"
                        style={{ background: "rgba(255,255,255,0.05)" }}
                      >
                        {["480p", "720p", "1080p", "4K"].map((r) => (
                          <option
                            key={r}
                            value={r}
                            style={{ background: "#1a1a2e" }}
                          >
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-2">
                        Output Format
                      </p>
                      <PillOption
                        options={["MP4", "GIF", "WebM"]}
                        value={s.format}
                        onChange={(v) =>
                          updateWizard({ settings: { ...s, format: v } })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              type="button"
              onClick={() =>
                step === 0
                  ? navigate("/dashboard")
                  : setStep((prev) => prev - 1)
              }
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-150"
            >
              <ChevronLeft size={16} />
              {step === 0 ? "Cancel" : "Back"}
            </button>
            <GradientButton
              onClick={handleNext}
              disabled={!canNext[step]}
              className="gap-2 disabled:opacity-40"
            >
              {step === 2 ? "Generate Cartoon" : "Next Step"}
              <ChevronRight size={16} />
            </GradientButton>
          </div>
        </div>
      </div>
    </div>
  );
}
