import { AlertTriangle, Bell, Palette, Shield, User } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GradientButton from "../components/GradientButton";
import Sidebar, { MobileMenuButton } from "../components/Sidebar";
import { useApp } from "../context/AppContext";

function Toggle({
  checked,
  onChange,
}: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="w-11 h-6 rounded-full transition-all duration-200 relative shrink-0"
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
  );
}

const styles = [
  "2D Cartoon",
  "Anime",
  "Pixar 3D",
  "Comic Book",
  "Hand-Drawn Sketch",
  "Watercolor",
];

export default function SettingsPage() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState({
    processing: true,
    weekly: false,
    product: true,
    marketing: false,
  });
  const [defaultStyle, setDefaultStyle] = useState("2D Cartoon");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    logout();
    navigate("/");
  };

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
          <h1 className="text-xl font-bold">Settings</h1>
        </header>

        <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
          {/* Profile */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <User size={18} style={{ color: "#A78BFA" }} />
              <h2 className="font-semibold">Profile</h2>
            </div>
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
                }}
              >
                {user.initials}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <GradientButton variant="outline" size="sm">
                Edit Profile
              </GradientButton>
            </div>
          </section>

          {/* Notifications */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <Bell size={18} style={{ color: "#06B6D4" }} />
              <h2 className="font-semibold">Notifications</h2>
            </div>
            <div className="divide-y divide-white/5">
              {[
                {
                  key: "processing" as const,
                  label: "Processing complete alerts",
                  desc: "Get notified when your video is ready",
                },
                {
                  key: "weekly" as const,
                  label: "Weekly usage summary",
                  desc: "A weekly digest of your activity",
                },
                {
                  key: "product" as const,
                  label: "Product updates",
                  desc: "New features and improvements",
                },
                {
                  key: "marketing" as const,
                  label: "Marketing emails",
                  desc: "Promotions and special offers",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between py-3.5"
                >
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <Toggle
                    checked={notifications[item.key]}
                    onChange={(v) =>
                      setNotifications((n) => ({ ...n, [item.key]: v }))
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Default style */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <Palette size={18} style={{ color: "#22D3EE" }} />
              <h2 className="font-semibold">Default Style</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Style applied by default when creating a new project
            </p>
            <select
              value={defaultStyle}
              onChange={(e) => setDefaultStyle(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl text-sm border border-white/10 focus:outline-none focus:border-purple-500/50 text-foreground"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              {styles.map((s) => (
                <option key={s} value={s} style={{ background: "#1a1a2e" }}>
                  {s}
                </option>
              ))}
            </select>
          </section>

          {/* Account plan */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <Shield size={18} style={{ color: "#F59E0B" }} />
              <h2 className="font-semibold">Account Plan</h2>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Free Tier</span>
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      background: "rgba(107,114,128,0.2)",
                      color: "#9CA3AF",
                      border: "1px solid rgba(107,114,128,0.3)",
                    }}
                  >
                    Free
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  3 of 5 videos used this month
                </p>
              </div>
            </div>
            <div
              className="h-2 rounded-full mb-4"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: "60%",
                  background:
                    "linear-gradient(90deg, #7C3AED 0%, #06B6D4 100%)",
                }}
              />
            </div>
            <div
              className="rounded-xl p-4 mb-4"
              style={{
                background:
                  "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%)",
                border: "1px solid rgba(124,58,237,0.25)",
              }}
            >
              <p className="text-sm font-semibold gradient-text mb-2">
                Upgrade to Pro
              </p>
              <ul className="space-y-1.5">
                {[
                  "Unlimited videos",
                  "4K resolution",
                  "All 6 styles",
                  "Priority processing",
                  "MP4 / GIF / WebM export",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span style={{ color: "#7C3AED" }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <GradientButton className="w-full mt-4">
                Upgrade for $19/month
              </GradientButton>
            </div>
          </section>

          {/* Danger zone */}
          <section
            className="rounded-2xl p-6"
            style={{
              background: "rgba(220,38,38,0.07)",
              border: "1px solid rgba(220,38,38,0.2)",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={18} className="text-red-400" />
              <h2 className="font-semibold text-red-400">Danger Zone</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Once you delete your account, all your data will be permanently
              removed. This action cannot be undone.
            </p>
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2 rounded-xl text-sm font-medium text-red-400 border border-red-500/40 hover:bg-red-500/10 transition-colors"
            >
              Delete Account
            </button>
          </section>
        </div>
      </div>

      {/* Delete modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
        >
          <div
            className="glass-card rounded-2xl p-8 max-w-sm w-full text-center"
            style={{ background: "rgba(20,21,27,0.98)" }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(220,38,38,0.15)" }}
            >
              <AlertTriangle size={26} className="text-red-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Delete Account?</h3>
            <p className="text-sm text-muted-foreground mb-6">
              This will permanently delete your account and all your projects.
              This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium border border-white/10 hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white transition-colors"
                style={{ background: "#DC2626" }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
