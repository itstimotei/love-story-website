import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Download, Search, ArrowLeft, Settings } from "lucide-react";
import { Link } from "react-router-dom";

import type { Tables } from "@/integrations/supabase/types";
import { serializeCsv } from "@/lib/csv";

type RsvpEntry = Tables<"rsvp_responses">;

const RsvpManagement = () => {
  const { id } = useParams<{ id: string }>();
  const [responses, setResponses] = useState<RsvpEntry[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "yes" | "no">("all");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setLoadError(false);
    setResponses([]);
    void supabase.from("rsvp_responses")
      .select("*")
      .eq("invitation_id", id)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        setResponses(data ?? []);
        setLoadError(!!error);
        setLoading(false);
      });
    return () => { active = false; };
  }, [id]);

  const filtered = responses.filter((r) => {
    if (filter !== "all" && r.attendance !== filter) return false;
    if (search && !r.full_name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  const exportCSV = () => {
    const headers = ["Nume", "Participare", "Adulți", "Copii", "Telefon", "Mesaj", "Data"];
    const rows = filtered.map((r) => [
      r.full_name,
      r.attendance === "yes" ? "Da" : "Nu",
      r.adults,
      r.children,
      r.phone,
      r.message || "",
      new Date(r.created_at).toLocaleDateString("ro-RO"),
    ]);
    const csv = serializeCsv([headers, ...rows]);
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rsvp-export-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const confirmed = responses.filter((r) => r.attendance === "yes");
  const totalAdults = confirmed.reduce((s, r) => s + r.adults, 0);
  const totalChildren = confirmed.reduce((s, r) => s + r.children, 0);

  return (
    <div>
      <Link to="/admin/invitations" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-card-foreground mb-4">
        <ArrowLeft size={14} /> Înapoi
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="font-display text-2xl font-bold text-foreground">Răspunsuri RSVP</h2>
        <Link
          to={`/admin/rsvp-config/${id}`}
          className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm text-muted-foreground hover:bg-accent transition-colors"
        >
          <Settings size={14} /> Configurare Google Sheets
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-card rounded-lg border border-border p-3">
          <p className="text-xs text-muted-foreground">Total răspunsuri</p>
          <p className="text-xl font-serif">{responses.length}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-3">
          <p className="text-xs text-muted-foreground">Confirmați</p>
          <p className="text-xl font-serif text-green-600">{confirmed.length}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-3">
          <p className="text-xs text-muted-foreground">Total adulți</p>
          <p className="text-xl font-serif">{totalAdults}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-3">
          <p className="text-xs text-muted-foreground">Total copii</p>
          <p className="text-xl font-serif">{totalChildren}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            aria-label="Caută după nume"
            placeholder="Caută după nume..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-card text-sm font-sans focus:outline-none focus:ring-1 focus:ring-sage"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "yes", "no"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`px-4 py-2.5 rounded-lg text-sm font-sans border transition-colors ${
                filter === f ? "bg-sage text-primary-foreground border-sage" : "border-border text-muted-foreground hover:bg-muted/50"
              }`}
            >
              {f === "all" ? "Toți" : f === "yes" ? "Vin" : "Nu vin"}
            </button>
          ))}
          <button
            onClick={exportCSV}
            disabled={loading || loadError || filtered.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm text-muted-foreground hover:bg-muted/50"
          >
            <Download size={14} /> CSV
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <p className="text-sm text-muted-foreground">Se încarcă...</p>
      ) : loadError ? (
        <p role="alert" className="text-sm text-destructive">Răspunsurile nu au putut fi încărcate.</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-xl border border-border">
          <p className="text-muted-foreground text-sm">Niciun răspuns găsit.</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-card rounded-xl border border-border">
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Nume</th>
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Participare</th>
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Adulți</th>
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Copii</th>
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Telefon</th>
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Mesaj</th>
                <th className="px-4 py-3 text-xs text-muted-foreground font-medium">Data</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b border-border/50 last:border-0">
                  <td className="px-4 py-3 text-card-foreground">{r.full_name}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      r.attendance === "yes" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {r.attendance === "yes" ? "Da" : "Nu"}
                    </span>
                  </td>
                  <td className="px-4 py-3">{r.adults}</td>
                  <td className="px-4 py-3">{r.children}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.phone}</td>
                  <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">{r.message || "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{new Date(r.created_at).toLocaleDateString("ro-RO")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RsvpManagement;
