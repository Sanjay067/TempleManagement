import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { LoadingState, PageHeader } from '../components/ui';
import { TempleHoursForm, KaryakramsScheduler } from '../features/darshan/components';

export default function DarshanPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await api.getDarshanSettings();
      setSettings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFieldChange = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setSaveSuccess(false);
  };

  const handleKaryakramChange = (index, field, value) => {
    setSettings((prev) => {
      const updated = prev.dailyKaryakrams.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      );
      return { ...prev, dailyKaryakrams: updated };
    });
    setSaveSuccess(false);
  };

  const handleAddKaryakram = () => {
    setSettings((prev) => ({
      ...prev,
      dailyKaryakrams: [
        ...prev.dailyKaryakrams,
        { time: '12:00 PM', title: 'New Pooja / Seva', details: 'Details of ritual and naivedyam' }
      ]
    }));
    setSaveSuccess(false);
  };

  const handleRemoveKaryakram = (index) => {
    setSettings((prev) => ({
      ...prev,
      dailyKaryakrams: prev.dailyKaryakrams.filter((_, i) => i !== index)
    }));
    setSaveSuccess(false);
  };

  const handleSaveAll = async (e) => {
    e.preventDefault();
    try {
      await api.updateDarshanSettings(settings);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading || !settings) {
    return <LoadingState message="Loading Darshan schedules..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Darshan Feed Manager"
        subtitle="Configure the temple's daily pooja timings, opening/closing hours, and Darshan feed details per SRS Section 9.6."
        actions={
          <button
            type="button"
            onClick={handleSaveAll}
            className="bg-primary hover:bg-[#C85A17] text-white px-5 py-2 rounded-full font-label text-label-sm font-semibold shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-base">save</span>
            <span>Save Changes</span>
          </button>
        }
      />

      {saveSuccess && (
        <div className="p-3 rounded-2xl bg-success/10 border border-success/30 text-success text-xs flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">check_circle</span>
          <span className="font-bold">Darshan schedule settings updated successfully! Live on member app.</span>
        </div>
      )}

      <form onSubmit={handleSaveAll} className="space-y-6 text-xs">
        <TempleHoursForm settings={settings} onChange={handleFieldChange} />

        <KaryakramsScheduler
          karyakrams={settings.dailyKaryakrams}
          onItemChange={handleKaryakramChange}
          onAddItem={handleAddKaryakram}
          onRemoveItem={handleRemoveKaryakram}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-primary hover:bg-[#C85A17] text-white font-bold text-xs shadow-sm transition"
          >
            Save All Darshan Schedules
          </button>
        </div>
      </form>
    </div>
  );
}
