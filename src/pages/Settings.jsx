import { useEffect, useState } from "react";
import { api } from "../services/api";

function Settings() {
  const [settingsData, setSettingsData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    siteName: "",
    theme: "Light",
    notifications: true,
    language: "English",
    timezone: "Asia/Kolkata",
    twoFactor: false,
  });

  const [saved, setSaved] = useState(false);

  const loadSettingsData = async () => {
    setLoading(true);
    try {
      const data = await api.getSettings();
      setSettingsData(data);
    } catch (error) {
      console.error("UserData loading failed", error)
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSettingsData()
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    console.log("Settings saved:", formData);

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handleReset = () => {
    if (settingsData) {
      setFormData(settingsData);
    }

    setSaved(false);
  };

  if (loading && !settingsData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!settingsData) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <p className="text-sm text-slate-500">
          Settings data not available.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-xl font-medium text-slate-900">
          Settings
        </h2>

        <p className="text-sm text-slate-400 mt-1">
          Manage your application preferences.
        </p>
      </div>

      {/* General Settings */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">

        <div className="p-6 border-b border-slate-200">
          <h3 className="text-base font-medium text-slate-800">
            General Settings
          </h3>

          <p className="text-sm text-slate-400 mt-1">
            Configure basic application settings.
          </p>
        </div>

        <div className="p-6 space-y-6">

          {/* Site Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Site Name
            </label>

            <input
              type="text"
              name="siteName"
              value={formData.siteName}
              onChange={handleChange}
              className="
                w-full
                px-4 py-2.5
                rounded-lg
                border border-slate-200
                text-sm
                outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            />
          </div>

          {/* Theme */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Theme
            </label>

            <select
              name="theme"
              value={formData.theme}
              onChange={handleChange}
              className="
                w-full
                px-4 py-2.5
                rounded-lg
                border border-slate-200
                text-sm
                outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            >
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
              <option value="System">System</option>
            </select>
          </div>

          {/* Language */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Language
            </label>

            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="
                w-full
                px-4 py-2.5
                rounded-lg
                border border-slate-200
                text-sm
                outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Timezone */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Timezone
            </label>

            <select
              name="timezone"
              value={formData.timezone}
              onChange={handleChange}
              className="
                w-full
                px-4 py-2.5
                rounded-lg
                border border-slate-200
                text-sm
                outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            >
              <option value="Asia/Kolkata">
                Asia/Kolkata
              </option>

              <option value="Asia/Dubai">
                Asia/Dubai
              </option>

              <option value="Europe/London">
                Europe/London
              </option>

              <option value="America/New_York">
                America/New_York
              </option>
            </select>
          </div>

        </div>

      </div>

      {/* Notification Settings */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">

        <div className="p-6 border-b border-slate-200">
          <h3 className="text-base font-medium text-slate-800">
            Notifications
          </h3>

          <p className="text-sm text-slate-400 mt-1">
            Control application notifications.
          </p>
        </div>

        <div className="p-6">

          <label className="flex items-center justify-between gap-4 cursor-pointer">

            <div>
              <p className="text-sm font-medium text-slate-700">
                Email Notifications
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Receive important updates through email.
              </p>
            </div>

            <input
              type="checkbox"
              name="notifications"
              checked={formData.notifications}
              onChange={handleChange}
              className="w-5 h-5 accent-indigo-600"
            />

          </label>

        </div>

      </div>

      {/* Security */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">

        <div className="p-6 border-b border-slate-200">
          <h3 className="text-base font-medium text-slate-800">
            Security
          </h3>

          <p className="text-sm text-slate-400 mt-1">
            Manage account security preferences.
          </p>
        </div>

        <div className="p-6">

          <label className="flex items-center justify-between gap-4 cursor-pointer">

            <div>
              <p className="text-sm font-medium text-slate-700">
                Two-Factor Authentication
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Add an additional layer of security.
              </p>
            </div>

            <input
              type="checkbox"
              name="twoFactor"
              checked={formData.twoFactor}
              onChange={handleChange}
              className="w-5 h-5 accent-indigo-600"
            />

          </label>

        </div>

      </div>

      {/* Actions */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            {saved && (
              <p className="text-sm text-emerald-600">
                ✓ Settings saved successfully
              </p>
            )}
          </div>

          <div className="flex gap-3">

            <button
              onClick={handleReset}
              className="
                px-5 py-2.5
                rounded-lg
                border border-slate-200
                text-sm
                text-slate-600
                hover:bg-slate-50
                transition
              "
            >
              Reset
            </button>

            <button
              onClick={handleSave}
              className="
                px-5 py-2.5
                rounded-lg
                bg-linear-to-r
                from-indigo-600
                to-purple-600
                text-white
                text-sm
                shadow-sm
                hover:shadow-md
                transition
              "
            >
              Save Settings
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;
