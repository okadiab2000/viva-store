import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { FileText, Save, Plus, Trash2, CheckCircle2 } from "lucide-react";

type PolicySlug = "privacy-policy" | "terms-of-service" | "cookie-policy";

type PolicySection = {
  heading: string;
  description: string;
  items: string[];
};

const POLICY_TABS: { slug: PolicySlug; label: string }[] = [
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "terms-of-service", label: "Terms of Service" },
  { slug: "cookie-policy", label: "Cookie Policy" },
];

export default function AdminPolicies() {
  const queryClient = useQueryClient();
  const [activeSlug, setActiveSlug] = useState<PolicySlug>("privacy-policy");

  const [title, setTitle] = useState("");
  const [badge, setBadge] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [bannerTitle, setBannerTitle] = useState("");
  const [bannerDescription, setBannerDescription] = useState("");
  const [sections, setSections] = useState<PolicySection[]>([]);

  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const { data: policies = [], isLoading } = useQuery({
    queryKey: ["admin-policies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_policies")
        .select("*")
        .order("slug", { ascending: true });
      if (error) throw new Error(error.message);
      return data || [];
    },
  });

  const currentPolicy = policies.find((p: any) => p.slug === activeSlug);

  useEffect(() => {
    if (currentPolicy) {
      setTitle(currentPolicy.title || "");
      setBadge(currentPolicy.badge || "");
      setSubtitle(currentPolicy.subtitle || "");
      setBannerTitle(currentPolicy.banner_title || "");
      setBannerDescription(currentPolicy.banner_description || "");
      setSections(
        Array.isArray(currentPolicy.sections) ? currentPolicy.sections : [],
      );
    } else {
      const fallbackLabel =
        POLICY_TABS.find((t) => t.slug === activeSlug)?.label || "";
      setTitle(fallbackLabel);
      setBadge("");
      setSubtitle("");
      setBannerTitle("");
      setBannerDescription("");
      setSections([]);
    }
    setSavedNotice(false);
  }, [activeSlug, currentPolicy]);

  const addSection = () => {
    setSections((prev) => [
      ...prev,
      { heading: "", description: "", items: [] },
    ]);
  };

  const removeSection = (idx: number) => {
    setSections((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateSectionField = (
    idx: number,
    field: "heading" | "description",
    value: string,
  ) => {
    setSections((prev) =>
      prev.map((sec, i) => (i === idx ? { ...sec, [field]: value } : sec)),
    );
  };

  const addBulletItem = (secIdx: number) => {
    setSections((prev) =>
      prev.map((sec, i) =>
        i === secIdx ? { ...sec, items: [...(sec.items || []), ""] } : sec,
      ),
    );
  };

  const updateBulletItem = (secIdx: number, itemIdx: number, value: string) => {
    setSections((prev) =>
      prev.map((sec, i) => {
        if (i !== secIdx) return sec;
        const nextItems = [...(sec.items || [])];
        nextItems[itemIdx] = value;
        return { ...sec, items: nextItems };
      }),
    );
  };

  const removeBulletItem = (secIdx: number, itemIdx: number) => {
    setSections((prev) =>
      prev.map((sec, i) => {
        if (i !== secIdx) return sec;
        return {
          ...sec,
          items: (sec.items || []).filter((_, j) => j !== itemIdx),
        };
      }),
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);

    const cleanedSections = sections.map((sec) => ({
      heading: sec.heading.trim(),
      description: sec.description.trim(),
      items: (sec.items || [])
        .map((item) => item.trim())
        .filter((item) => item.length > 0),
    }));

    const { error } = await supabase.from("site_policies").upsert(
      {
        slug: activeSlug,
        title: title.trim(),
        badge: badge.trim(),
        subtitle: subtitle.trim(),
        banner_title: bannerTitle.trim(),
        banner_description: bannerDescription.trim(),
        sections: cleanedSections,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "slug" },
    );

    setSaving(false);

    if (error) {
      alert("Error saving policy: " + error.message);
      return;
    }

    setSavedNotice(true);
    queryClient.invalidateQueries({ queryKey: ["admin-policies"] });
    queryClient.invalidateQueries({ queryKey: ["policy", activeSlug] });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#0b3d2e]">
            Policies Management
          </h2>
          <p className="text-xs text-gray-500">
            Edit Privacy Policy, Terms of Service, and Cookie Policy sections.
          </p>
        </div>

        {savedNotice && (
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved successfully</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm w-fit">
        {POLICY_TABS.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => setActiveSlug(tab.slug)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeSlug === tab.slug
                ? "bg-[#0b3d2e] text-white shadow-sm"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {isLoading ? (
        <p className="text-xs text-gray-500">Loading policies...</p>
      ) : (
        <form
          onSubmit={handleSave}
          className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6"
        >
          {/* Header & Banner Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase">
                Page Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase">
                Top Badge
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">
              Header Subtitle
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase">
                Banner Title
              </label>
              <input
                type="text"
                value={bannerTitle}
                onChange={(e) => setBannerTitle(e.target.value)}
                className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase">
                Banner Description
              </label>
              <input
                type="text"
                value={bannerDescription}
                onChange={(e) => setBannerDescription(e.target.value)}
                className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
              />
            </div>
          </div>

          {/* Sections Editor */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-[#0b3d2e]">
                Policy Sections
              </h3>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Section</span>
              </button>
            </div>

            {sections.map((sec, secIdx) => (
              <div
                key={secIdx}
                className="p-4 rounded-2xl border border-gray-200 bg-gray-50/60 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#0b3d2e]">
                    Section #{secIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeSection(secIdx)}
                    className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer"
                    title="Delete Section"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Section Heading (e.g. 1. Information We Collect)"
                  value={sec.heading}
                  onChange={(e) =>
                    updateSectionField(secIdx, "heading", e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs font-bold outline-none focus:border-[#0b3d2e]"
                />

                <textarea
                  rows={2}
                  placeholder="Section paragraph..."
                  value={sec.description}
                  onChange={(e) =>
                    updateSectionField(secIdx, "description", e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />

                {/* Bullet Points */}
                <div className="space-y-2 pl-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-500 uppercase">
                      Bullet Points (Optional)
                    </span>
                    <button
                      type="button"
                      onClick={() => addBulletItem(secIdx)}
                      className="text-[11px] font-bold text-[#0b3d2e] hover:underline cursor-pointer"
                    >
                      + Add Bullet
                    </button>
                  </div>

                  {(sec.items || []).map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Bullet item text..."
                        value={item}
                        onChange={(e) =>
                          updateBulletItem(secIdx, itemIdx, e.target.value)
                        }
                        className="flex-1 rounded-xl border border-gray-200 bg-white p-2 text-xs outline-none focus:border-[#0b3d2e]"
                      />
                      <button
                        type="button"
                        onClick={() => removeBulletItem(secIdx, itemIdx)}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#0b3d2e] text-white px-6 py-3 rounded-xl text-xs font-bold hover:bg-[#0f523d] transition shadow-md disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
