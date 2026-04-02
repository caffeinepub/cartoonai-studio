import { Check, Loader2, XCircle } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const processingSteps = [
  "Analyzing video frames...",
  "Detecting subjects and objects...",
  "Applying style transfer...",
  "Preserving motion consistency...",
  "Rendering final output...",
];

const stepProgress = [0, 20, 40, 65, 85, 100];

export default function ProcessingPage() {
  const { user, wizard, resetWizard } = useApp();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [log, setLog] = useState<{ step: string; time: string }[]>([]);
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    if (!wizard.videoName) {
      navigate("/new-project");
    }
  }, [user, wizard, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (cancelledRef.current) {
        clearInterval(interval);
        return;
      }
      setProgress((prev) => {
        const next = Math.min(prev + 0.7, 100);
        for (let i = stepProgress.length - 1; i >= 0; i--) {
          if (next >= stepProgress[i]) {
            setCurrentStep(Math.min(i, processingSteps.length - 1));
            break;
          }
        }
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (!cancelledRef.current) navigate("/preview");
          }, 1200);
        }
        return next;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [navigate]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (cancelledRef.current) {
        clearInterval(timer);
        return;
      }
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentStep > 0 && currentStep <= processingSteps.length) {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;
      setLog((prev) => {
        if (prev.find((l) => l.step === processingSteps[currentStep - 1]))
          return prev;
        return [
          ...prev,
          { step: processingSteps[currentStep - 1], time: timeStr },
        ];
      });
    }
  }, [currentStep]);

  const handleCancel = () => {
    cancelledRef.current = true;
    resetWizard();
    navigate("/dashboard");
  };

  const pct = Math.round(progress);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{ background: "#0D0D0F" }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, #7C3AED 0%, #06B6D4 100%)",
        }}
      />

      <div className="w-full max-w-xl relative z-10">
        <div className="glass-card rounded-3xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">Processing Your Video</h1>
            <p className="text-sm text-muted-foreground">
              {wizard.selectedStyle} style · {wizard.settings.resolution} ·{" "}
              {wizard.settings.format}
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">
                {
                  processingSteps[
                    Math.min(currentStep, processingSteps.length - 1)
                  ]
                }
              </span>
              <span className="font-bold gradient-text">{pct}%</span>
            </div>
            <div
              className="h-3 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300 progress-glow"
                style={{
                  width: `${pct}%`,
                  background:
                    "linear-gradient(90deg, #7C3AED 0%, #06B6D4 100%)",
                }}
              />
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-3 mb-8">
            {processingSteps.map((stepName, i) => {
              const done = i < currentStep;
              const active = i === currentStep && pct < 100;
              const logEntry = log.find((l) => l.step === stepName);

              return (
                <div
                  key={stepName}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all duration-300"
                  style={{
                    background: active
                      ? "rgba(124,58,237,0.12)"
                      : done
                        ? "rgba(6,182,212,0.07)"
                        : "rgba(255,255,255,0.03)",
                  }}
                >
                  <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                    {done ? (
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(6,182,212,0.2)" }}
                      >
                        <Check size={12} style={{ color: "#22D3EE" }} />
                      </div>
                    ) : active ? (
                      <Loader2
                        size={16}
                        className="animate-spin"
                        style={{ color: "#A78BFA" }}
                      />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-white/20" />
                    )}
                  </div>
                  <span
                    className="text-sm flex-1"
                    style={{
                      color: done ? "#6EE7B7" : active ? "#F3F4F6" : "#6B7280",
                    }}
                  >
                    {stepName}
                  </span>
                  {logEntry && (
                    <span className="text-xs text-muted-foreground">
                      {logEntry.time}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time remaining */}
          <div
            className="flex items-center justify-between p-4 rounded-xl mb-6"
            style={{ background: "rgba(255,255,255,0.04)" }}
          >
            <span className="text-sm text-muted-foreground">
              Estimated time remaining
            </span>
            <span
              className="font-bold tabular-nums"
              style={{ color: "#A78BFA" }}
            >
              {timeLeft > 0 ? `${timeLeft}s` : "Almost done..."}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCancel}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-red-400 hover:bg-red-500/10 border border-white/8 transition-all duration-150"
          >
            <XCircle size={16} />
            Cancel Processing
          </button>
        </div>
      </div>
    </div>
  );
}
