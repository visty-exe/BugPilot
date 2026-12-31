import { useState } from "react";
import { Bot, Eye, EyeOff, GitBranch } from "lucide-react";

const settingsTabs = [
  { id: "profile", label: "Profile" },
  { id: "account", label: "Account & Security" },
  { id: "preferences", label: "Preferences" },
  { id: "notifications", label: "Notifications" },
  { id: "integrations", label: "Integrations" },
];

const Settings = () => {
  const [activeTabs, setActiveTabs] = useState("profile");
  const [isSaved, setIsSaved] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteText, setDeleteText] = useState("");
  const [securityMessage, setSecurityMessage] = useState("");
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("bugpilot-profile");
    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          fullName: "",
          email: "",
          bio: "",
        };
  });
  const initials = profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const handleSaveProfile = () => {
    if (!profile.fullName.trim()) {
      alert("Full name is required.");
      return;
    }

    if (!profile.email.trim()) {
      alert("Email is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(profile.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    localStorage.setItem("bugpilot-profile", JSON.stringify(profile));

    setIsSaved(true);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB.");
      return;
    }
    const imageUrl = URL.createObjectURL(file);
    setAvatar(imageUrl);
  };

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });
  const handleUpdatePassword = () => {
    if (!password.currentPassword) {
      alert("Current password is required.");
      return;
    }

    if (!password.newPassword) {
      alert("New password is required.");
      return;
    }

    if (password.newPassword.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    if (password.newPassword === password.currentPassword) {
      alert("New password must be different from current password.");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setSecurityMessage(
      "Password format is valid. No password was changed because authentication is not connected.",
    );
  };

  // Preferences
  const [isPreferencesSaved, setIsPreferencesSaved] = useState(false);
  const [preference, setPreference] = useState(() => {
    const savedPreferences = localStorage.getItem("bugpilot-preferences");

    return savedPreferences
      ? JSON.parse(savedPreferences)
      : {
          language: "English",
          timezone: "Asia/Kolkata",
          defaultView: "List",
          defaultPriority: "Medium",
          aiSuggestions: true,
        };
  });
  const handleSavePreferences = () => {
    localStorage.setItem("bugpilot-preferences", JSON.stringify(preference));
    setIsPreferencesSaved(true);
  };
  // Notification
  const [notifications, setNotifications] = useState(() => {
    const savedNotifications = localStorage.getItem("bugpilot-notifications");

    return savedNotifications
      ? JSON.parse(savedNotifications)
      : {
          issueAssigned: true,
          issueUpdated: true,
          projectUpdates: true,
          weeklyDigest: false,
          emailNotifications: false,
          aiAnalysis: true,
        };
  });

  const [isNotificationsSaved, setIsNotificationsSaved] = useState(false);
  const handleSaveNotifications = () => {
    localStorage.setItem(
      "bugpilot-notifications",
      JSON.stringify(notifications),
    );

    setIsNotificationsSaved(true);
  };
  // Integration Page
  const [isGithubConnected, setIsGithubConnected] = useState(() => {
    return localStorage.getItem("bugpilot-github-connected") === "true";
  });
  const handleGithubConnection = () => {
    const newStatus = !isGithubConnected;
    setIsGithubConnected(newStatus);
    localStorage.setItem("bugpilot-github-connected", String(newStatus));
  };

  const [groqApiKey, setGroqApiKey] = useState("");
  const [isGroqConnected, setIsGroqConnected] = useState(false);
  const [groqError, setGroqError] = useState("");

  const handleGroqApi = () => {
    if (isGroqConnected) {
      setIsGroqConnected(false);
      return;
    }

    if (!groqApiKey.trim()) {
      setGroqError("No API key connected");
      return;
    }
    if (!groqApiKey.trim().startsWith("gsk_")) {
      setGroqError("Invalid API key");
      return;
    }
    setGroqError("");
    setIsGroqConnected(true);
  };

  return (
    <div className="p-3 space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-semibold text-lg text-bp-navy">Settings</h2>

        <p className="text-sm text-bp-charcoal tracking-tight">
          Manage your account, preferences and integrations.
        </p>
      </div>

      <hr className="text-gray-200" />

      {/* Settings Content */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Settings Navigation */}
        <div className="md:col-span-1">
          <div className="flex flex-col gap-1">
            {settingsTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabs(tab.id)}
                className={`cursor-pointer rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  activeTabs === tab.id
                    ? "bg-bp-navy font-medium text-white"
                    : "text-bp-slate hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Settings Content */}
        <div className="md:col-span-3">
          {/* Profile Settings */}
          {activeTabs === "profile" && (
            <div className="space-y-6">
              {/* Section Header */}
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-bp-navy">
                  Profile Settings
                </h2>

                <p className="text-sm tracking-tight text-bp-slate">
                  Manage your personal information and how it appears on
                  BugPilot.
                </p>
              </div>

              <hr className="text-gray-200" />

              {/* Profile Avatar */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-bp-navy text-xl font-semibold text-white">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt="Profile avatar"
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    initials || "?"
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="avatar-upload"
                    className="inline-block cursor-pointer rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-bp-navy transition-colors hover:bg-gray-100"
                  >
                    Change Avatar
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    className="hidden"
                    id="avatar-upload"
                    onChange={handleAvatarChange}
                  />

                  <p className="text-xs text-bp-slate">
                    JPG or PNG. Maximum size 2MB.
                  </p>
                </div>
              </div>

              {/* Profile Fields */}
              <div className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-bp-navy">
                    Full Name
                  </label>

                  <input
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        fullName: e.target.value,
                      })
                    }
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-bp-navy">
                    Email Address
                  </label>

                  <input
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        email: e.target.value,
                      })
                    }
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                  />
                </div>

                {/* Bio */}
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-bp-navy">
                    Bio
                  </label>

                  <textarea
                    value={profile.bio}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        bio: e.target.value,
                      })
                    }
                    rows={4}
                    placeholder="Tell us a little about yourself..."
                    className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                  />
                </div>
              </div>

              <hr className="text-gray-200" />

              {/* Save Button */}
              <div className="flex items-center justify-end gap-4">
                {isSaved && (
                  <p className="text-sm text-bp-slate">
                    Profile saved successfully.
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="cursor-pointer rounded-lg bg-bp-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Account Settings */}
          {activeTabs === "account" && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-bp-navy">
                  Account & Security
                </h2>
                <p className="text-sm text-bp-slate">
                  Manage your password, active sessions and account security.
                </p>
              </div>
              <hr className="text-gray-200" />

              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUpdatePassword();
                }}
              >
                <div>
                  <h3 className="text-sm font-semibold text-bp-navy">
                    Change Password
                  </h3>
                  <p className="text-sm text-bp-slate">
                    Update your password to keep your account secure.
                  </p>
                </div>
                {(
                  [
                    [
                      "currentPassword",
                      "Current Password",
                      "Enter current password",
                    ],
                    ["newPassword", "New Password", "Enter new password"],
                    [
                      "confirmPassword",
                      "Confirm New Password",
                      "Confirm new password",
                    ],
                  ] as const
                ).map(([key, label, placeholder]) => (
                  <div key={key} className="space-y-1.5">
                    <label
                      htmlFor={key}
                      className="text-sm font-medium text-bp-navy"
                    >
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        id={key}
                        type={showPassword[key] ? "text" : "password"}
                        placeholder={placeholder}
                        value={password[key]}
                        autoComplete={
                          key === "currentPassword"
                            ? "current-password"
                            : "new-password"
                        }
                        onChange={(e) => {
                          setPassword((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }));
                          setSecurityMessage("");
                        }}
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 pr-10 text-sm text-bp-navy outline-none focus:border-bp-slate"
                      />
                      <button
                        type="button"
                        aria-label={`${showPassword[key] ? "Hide" : "Show"} ${label}`}
                        aria-pressed={showPassword[key]}
                        onClick={() =>
                          setShowPassword((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-bp-slate"
                      >
                        {showPassword[key] ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
                <p className="text-xs text-bp-slate">
                  Use at least 8 characters and a password different from your
                  current one.
                </p>
                {securityMessage && (
                  <p role="status" className="text-sm text-bp-slate">
                    {securityMessage}
                  </p>
                )}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-bp-navy px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                  >
                    Update Password
                  </button>
                </div>
              </form>

              <hr className="text-gray-200" />
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-bp-navy">
                    Active Sessions
                  </h3>
                  <p className="text-sm text-bp-slate">
                    Manage devices currently signed in to your account.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Current Browser
                    </p>
                    <p className="text-xs text-bp-slate">
                      Session management is not connected yet.
                    </p>
                  </div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-bp-slate">
                    This browser
                  </span>
                </div>
                <button
                  type="button"
                  disabled
                  title="Requires authentication backend"
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-bp-navy opacity-50 cursor-not-allowed"
                >
                  Sign out other sessions
                </button>
              </div>

              <hr className="text-gray-200" />
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-red-600">
                    Danger Zone
                  </h3>
                  <p className="text-sm text-bp-slate">
                    Permanently delete your account and associated data.
                  </p>
                </div>
                <div className="flex flex-col gap-4 rounded-lg border border-red-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Delete Account
                    </p>
                    <p className="text-xs text-bp-slate">
                      This action cannot be undone.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteText("");
                      setShowDeleteModal(true);
                    }}
                    className="cursor-pointer rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Delete Account
                  </button>
                </div>
              </div>

              {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="delete-account-title"
                    className="w-full max-w-md space-y-5 rounded-xl bg-white p-6 shadow-xl"
                  >
                    <div className="space-y-2">
                      <h3
                        id="delete-account-title"
                        className="text-lg font-semibold text-red-600"
                      >
                        Delete Account?
                      </h3>
                      <p className="text-sm text-bp-slate">
                        This action cannot be undone. Actual account deletion
                        will be available after authentication is connected.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="delete-confirm"
                        className="text-sm font-medium text-bp-navy"
                      >
                        Type DELETE to confirm
                      </label>
                      <input
                        id="delete-confirm"
                        type="text"
                        value={deleteText}
                        onChange={(e) => setDeleteText(e.target.value)}
                        placeholder="DELETE"
                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-bp-navy outline-none focus:border-red-400"
                      />
                    </div>
                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setShowDeleteModal(false);
                          setDeleteText("");
                        }}
                        className="cursor-pointer rounded-lg border border-gray-200 px-4 py-2 text-sm text-bp-navy hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deleteText !== "DELETE"}
                        onClick={() => {
                          if (deleteText !== "DELETE") return;
                          setShowDeleteModal(false);
                          setDeleteText("");
                          setSecurityMessage(
                            "Account deletion requires the authentication backend. Nothing was deleted.",
                          );
                        }}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Preferences Settings */}
          {activeTabs === "preferences" && (
            <div
              className="space-y-6"
              onChange={() => setIsPreferencesSaved(false)}
            >
              {/* Section Header */}
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-bp-navy">
                  Preferences
                </h2>

                <p className="text-sm tracking-tight text-bp-slate">
                  Customize your BugPilot experience.
                </p>
              </div>

              <hr className="text-gray-200" />

              {/* General Preferences */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-bp-navy">
                    General
                  </h3>

                  <p className="text-sm text-bp-slate">
                    Manage your default application settings.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-bp-navy">
                    Language
                  </label>

                  <select
                    value={preference.language}
                    onChange={(e) =>
                      setPreference({
                        ...preference,
                        language: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                  >
                    <option value="">English</option>
                    <option value="">Hindi</option>
                  </select>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-bp-navy">
                      Timezone
                    </label>
                    <select
                      value={preference.timezone}
                      onChange={(e) =>
                        setPreference({
                          ...preference,
                          timezone: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                    >
                      {" "}
                      <option value="Asia/Kolkata">India (IST)</option>
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">
                        New York (EST/EDT)
                      </option>
                      <option value="Europe/London">London (GMT/BST)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-bp-navy">
                      Default Issue View
                    </label>

                    <select
                      value={preference.defaultView}
                      onChange={(e) =>
                        setPreference({
                          ...preference,
                          defaultView: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                    >
                      <option value="List">List View</option>
                      <option value="Board">Board View</option>
                    </select>

                    <p className="text-xs text-bp-slate">
                      Choose how issues appear by default.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-bp-navy">
                      Default Issue Priority
                    </label>

                    <select
                      value={preference.defaultPriority}
                      onChange={(e) =>
                        setPreference({
                          ...preference,
                          defaultPriority: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-bp-navy outline-none focus:border-bp-slate"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>

                    <p className="text-xs text-bp-slate">
                      Set the default priority for newly created issues.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-bp-navy">
                        AI Preferences
                      </h3>

                      <p className="text-sm text-bp-slate">
                        Control how AI assists you in BugPilot.
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-bp-navy">
                          AI Suggestions
                        </p>

                        <p className="text-xs text-bp-slate">
                          Get AI-powered suggestions while analyzing issues.
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setIsPreferencesSaved(false);

                          setPreference({
                            ...preference,
                            aiSuggestions: !preference.aiSuggestions,
                          });
                        }}
                        type="button"
                        role="switch"
                        aria-checked={preference.aiSuggestions}
                        className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                          preference.aiSuggestions
                            ? "bg-bp-navy"
                            : "bg-gray-200"
                        }`}
                      >
                        <span
                          className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${
                            preference.aiSuggestions
                              ? "translate-x-5"
                              : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                    <hr className="text-gray-200" />

                    <div className="flex items-center justify-end gap-4">
                      {isPreferencesSaved && (
                        <p className="text-sm text-bp-slate">
                          Preferences saved successfully.
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={handleSavePreferences}
                        className="cursor-pointer rounded-lg bg-bp-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90"
                      >
                        Save Preferences
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTabs === "notifications" && (
            <div className="space-y-6">
              {/* Section Header */}
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-bp-navy">
                  Notifications
                </h2>

                <p className="text-sm tracking-tight text-bp-slate">
                  Manage how and when BugPilot notifies you.
                </p>
              </div>

              <hr className="text-gray-200" />

              {/* Activity Notifications */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-bp-navy">
                    Activity Notifications
                  </h3>

                  <p className="text-sm text-bp-slate">
                    Choose which activities you want to be notified about.
                  </p>
                </div>

                {/* Issue Assigned */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Issue Assigned
                    </p>
                    <p className="text-xs text-bp-slate">
                      Get notified when an issue is assigned to you.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label="Issue assigned notifications"
                    aria-checked={notifications.issueAssigned}
                    onClick={() => {
                      setIsNotificationsSaved(false);
                      setNotifications({
                        ...notifications,
                        issueAssigned: !notifications.issueAssigned,
                      });
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      notifications.issueAssigned ? "bg-bp-navy" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications.issueAssigned
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Issue Updated */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Issue Updated
                    </p>
                    <p className="text-xs text-bp-slate">
                      Get notified when an issue is updated.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label="Issue updated notifications"
                    aria-checked={notifications.issueUpdated}
                    onClick={() => {
                      setIsNotificationsSaved(false);
                      setNotifications({
                        ...notifications,
                        issueUpdated: !notifications.issueUpdated,
                      });
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      notifications.issueUpdated ? "bg-bp-navy" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications.issueUpdated
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Project Updates */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Project Updates
                    </p>
                    <p className="text-xs text-bp-slate">
                      Get notified about changes in your projects.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label="Project update notifications"
                    aria-checked={notifications.projectUpdates}
                    onClick={() => {
                      setIsNotificationsSaved(false);
                      setNotifications({
                        ...notifications,
                        projectUpdates: !notifications.projectUpdates,
                      });
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      notifications.projectUpdates
                        ? "bg-bp-navy"
                        : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications.projectUpdates
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <hr className="text-gray-200" />

              {/* Email Notifications */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-bp-navy">
                    Email Notifications
                  </h3>

                  <p className="text-sm text-bp-slate">
                    Control which notifications you receive through email.
                  </p>
                </div>

                {/* Email Alerts */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Email Alerts
                    </p>
                    <p className="text-xs text-bp-slate">
                      Receive important BugPilot updates through email.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label="Email notifications"
                    aria-checked={notifications.emailNotifications}
                    onClick={() => {
                      setIsNotificationsSaved(false);
                      setNotifications({
                        ...notifications,
                        emailNotifications: !notifications.emailNotifications,
                      });
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      notifications.emailNotifications
                        ? "bg-bp-navy"
                        : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications.emailNotifications
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Weekly Digest */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      Weekly Digest
                    </p>
                    <p className="text-xs text-bp-slate">
                      Receive a weekly summary of your project activity.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label="Weekly digest"
                    aria-checked={notifications.weeklyDigest}
                    onClick={() => {
                      setIsNotificationsSaved(false);
                      setNotifications({
                        ...notifications,
                        weeklyDigest: !notifications.weeklyDigest,
                      });
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      notifications.weeklyDigest ? "bg-bp-navy" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications.weeklyDigest
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <hr className="text-gray-200" />

              {/* AI Notifications */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-bp-navy">
                    AI Notifications
                  </h3>

                  <p className="text-sm text-bp-slate">
                    Manage notifications related to AI-powered features.
                  </p>
                </div>

                {/* AI Analysis */}
                <div className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-bp-navy">
                      AI Analysis
                    </p>
                    <p className="text-xs text-bp-slate">
                      Get notified when an AI analysis is completed.
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label="AI analysis notifications"
                    aria-checked={notifications.aiAnalysis}
                    onClick={() => {
                      setIsNotificationsSaved(false);
                      setNotifications({
                        ...notifications,
                        aiAnalysis: !notifications.aiAnalysis,
                      });
                    }}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                      notifications.aiAnalysis ? "bg-bp-navy" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications.aiAnalysis
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <hr className="text-gray-200" />

              {/* Save Notifications */}
              <div className="flex items-center justify-end gap-4">
                {isNotificationsSaved && (
                  <p className="text-sm text-bp-slate">
                    Notifications saved successfully.
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSaveNotifications}
                  className="cursor-pointer rounded-lg bg-bp-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90"
                >
                  Save Notifications
                </button>
              </div>
            </div>
          )}

          {/* Integration Settings */}
          {activeTabs === "integrations" && (
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-xl font-semibold text-bp-navy">
                  Integrations
                </h2>
                <p className="mt-1 text-sm text-bp-slate">
                  Connect external services to your BugPilot workspace.
                </p>
              </div>

              {/* GitHub Integration */}
              <div className="rounded-xl border border-gray-200 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <GitBranch size={28} className="text-bp-navy" />

                    <div>
                      <h3 className="font-semibold text-bp-navy">GitHub</h3>
                      <p className="text-sm text-bp-slate">
                        Connect your GitHub account to manage repositories.
                      </p>
                      <p
                        className={`mt-1 text-xs ${
                          isGithubConnected ? "text-green-600" : "text-bp-slate"
                        }`}
                      >
                        {isGithubConnected ? "Connected" : "Not connected"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleGithubConnection}
                    className={`rounded-lg px-4 py-2 text-sm font-medium ${
                      isGithubConnected
                        ? "border border-gray-200 text-bp-slate"
                        : "bg-bp-navy text-white"
                    }`}
                  >
                    {isGithubConnected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              </div>

              {/* OpenRouter integration */}
              <div className="space-y-6 rounded-lg border border-gray-200 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-center gap-4">
                    <Bot size={28} className="text-bp-navy" />
                    <div>
                      <h2 className="font-semibold text-bp-navy">Groq</h2>
                      <p className="text-sm text-bp-slate">
                        Connect AI models for intelligent debugging.
                      </p>
                    </div>
                  </div>
                  <span className="flex items-center justify-center tracking-tighter text-sm text-white rounded-full px-2 bg-bp-navy font-semibold py-0.5">
                    {isGroqConnected ? "Connected" : "Not Connected"}
                  </span>
                </div>
                <hr className="border-gray-300" />
                <p className=" text-bp-slate">API Key</p>

                <div className="flex flex-col gap-2 ">
                  <input
                    value={groqApiKey}
                    onChange={(e) => setGroqApiKey(e.target.value)}
                    type="password"
                    placeholder="Enter Groq Api key"
                    className="focus:outline-none border border-gray-200 rounded-xl p-2 w-full md:w-[50%]"
                  />
                  <p className="text-xs text-bp-slate px-2">
                    Your API key will be used to connect AI services.
                  </p>
                </div>

                <div className="flex justify-end items-center">
                  <button
                    onClick={handleGroqApi}
                    type="button"
                    className="relative right-0 bg-bp-navy px-3 py-2 text-white rounded-lg transition hover:opacity-90 cursor-pointer"
                  >
                    {isGroqConnected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
