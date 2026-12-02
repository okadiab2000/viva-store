import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { Save, CheckCircle2, Smartphone, Share2 } from "lucide-react";

export default function AdminSocialApps() {
  const queryClient = useQueryClient();

  const [facebookUrl, setFacebookUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [twitterUrl, setTwitterUrl] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [appStoreUrl, setAppStoreUrl] = useState("");
  const [googlePlayUrl, setGooglePlayUrl] = useState("");

  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const { data: settings, isLoading } = useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", "default")
        .single();
      if (error) throw new Error(error.message);
      return data;
    },
  });

  useEffect(() => {
    if (settings) {
      setFacebookUrl(settings.facebook_url || "");
      setInstagramUrl(settings.instagram_url || "");
      setTwitterUrl(settings.twitter_url || "");
      setYoutubeUrl(settings.youtube_url || "");
      setAppStoreUrl(settings.app_store_url || "");
      setGooglePlayUrl(settings.google_play_url || "");
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(false);

    const { error } = await supabase.from("site_settings").upsert(
      {
        id: "default",
        facebook_url: facebookUrl.trim(),
        instagram_url: instagramUrl.trim(),
        twitter_url: twitterUrl.trim(),
        youtube_url: youtubeUrl.trim(),
        app_store_url: appStoreUrl.trim(),
        google_play_url: googlePlayUrl.trim(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    );

    setSaving(false);

    if (error) {
      alert("Error saving settings: " + error.message);
      return;
    }

    setSavedNotice(true);
    queryClient.invalidateQueries({ queryKey: ["site-settings"] });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#0b3d2e]">
            Social & Mobile Apps Settings
          </h2>
          <p className="text-xs text-gray-500">
            Manage footer social media links and App Store / Google Play URLs.
          </p>
        </div>

        {savedNotice && (
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved successfully</span>
          </div>
        )}
      </div>

      {isLoading ? (
        <p className="text-xs text-gray-500">Loading settings...</p>
      ) : (
        <form
          onSubmit={handleSave}
          className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6"
        >
          {/* Mobile Apps */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#0b3d2e] font-black text-sm">
              <Smartphone className="w-4 h-4" />
              <h3>Mobile Apps (Apple & Android)</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Apple App Store URL
                </label>
                <input
                  type="url"
                  placeholder="https://apps.apple.com/..."
                  value={appStoreUrl}
                  onChange={(e) => setAppStoreUrl(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Google Play URL
                </label>
                <input
                  type="url"
                  placeholder="https://play.google.com/store/apps/..."
                  value={googlePlayUrl}
                  onChange={(e) => setGooglePlayUrl(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-[#0b3d2e] font-black text-sm">
              <Share2 className="w-4 h-4" />
              <h3>Social Media Links</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Facebook URL
                </label>
                <input
                  type="url"
                  placeholder="https://facebook.com/..."
                  value={facebookUrl}
                  onChange={(e) => setFacebookUrl(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Instagram URL
                </label>
                <input
                  type="url"
                  placeholder="https://instagram.com/..."
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Twitter / X URL
                </label>
                <input
                  type="url"
                  placeholder="https://x.com/..."
                  value={twitterUrl}
                  onChange={(e) => setTwitterUrl(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  YouTube URL
                </label>
                <input
                  type="url"
                  placeholder="https://youtube.com/@..."
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>
            </div>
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
