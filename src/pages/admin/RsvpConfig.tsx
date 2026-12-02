import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Check, Copy, ExternalLink, FileSpreadsheet, Code2, Rocket, Link2, ChevronDown, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const APPS_SCRIPT_CODE = `const SHEET_NAME = "RSVP_CLEAN";

const SECRET_TOKEN = "";

const HEADERS = ["timestamp", "fullName", "attending", "phone", "message", "adults", "children", "source"];

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const names = ss.getSheets().map(s => s.getName());
  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      message: "RSVP endpoint is running",
      writingToSheet: SHEET_NAME,
      availableSheets: names,
      activeSpreadsheetId: ss.getId()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Missing body" }, 400);
    }

    const data = JSON.parse(e.postData.contents || "{}");

    if (SECRET_TOKEN && data.token !== SECRET_TOKEN) {
      return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    sheet.showColumns(1, HEADERS.length);

    const rowsToFix = Math.max(sheet.getLastRow() + 10, 50);
    sheet.getRange(1, 1, rowsToFix, HEADERS.length).breakApart();

    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

    const timestamp = new Date();
    const fullName = safeStr(data.fullName);
    const phone = safeStr(data.phone);
    const message = safeStr(data.message);
    const source = safeStr(data.source);

    const attendingBool =
      typeof data.attending === "boolean"
        ? data.attending
        : (safeStr(data.attending).toUpperCase() === "YES" || safeStr(data.attending).toLowerCase() === "yes");

    const attending = attendingBool ? "YES" : "NO";
    const adults = attendingBool ? toInt(data.adults, 1) : 0;
    const children = attendingBool ? toInt(data.children, 0) : 0;

    const row = [timestamp, fullName, attending, phone, message, adults, children, source];

    const nextRow = Math.max(sheet.getLastRow() + 1, 2);

    sheet.getRange(nextRow, 1, 1, HEADERS.length).breakApart();

    sheet.getRange(nextRow, 1, 1, row.length).setValues([row]);

    return jsonResponse({ ok: true, writingToSheet: SHEET_NAME, row: nextRow }, 200);
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) }, 500);
  } finally {
    lock.releaseLock();
  }
}

function safeStr(v) {
  if (v === null || v === undefined) return "";
  return String(v).trim();
}

function toInt(v, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.trunc(n);
}

function jsonResponse(obj, code) {
  const payload = Object.assign({ code }, obj);
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}`;

const REQUIRED_HEADERS =
  "timestamp  fullName  attending  phone  message  adults  children  source";

const RsvpConfig = () => {
  const { id } = useParams<{ id: string }>();
  const [currentStep, setCurrentStep] = useState(0);
  const [webhookUrl, setWebhookUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<"success" | "error" | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setWebhookUrl("");
    void supabase.from("invitation_integrations").select("rsvp_webhook_url")
      .eq("invitation_id", id).maybeSingle().then(({ data, error }) => {
        if (!active) return;
        if (error) toast.error("Configurația nu a putut fi încărcată.");
        else if (data) setWebhookUrl(data.rsvp_webhook_url);
      });
    return () => { active = false; };
  }, [id]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copiat în clipboard!");
    } catch {
      toast.error("Textul nu a putut fi copiat.");
    }
  };

  const saveWebhookUrl = async () => {
    if (!id || !webhookUrl.trim()) return;
    setSaving(true);
    try {
      const url = new URL(webhookUrl.trim());
      if (url.protocol !== "https:" || url.hostname !== "script.google.com"
        || !/^\/macros\/s\/[^/]+\/exec$/.test(url.pathname)) {
        toast.error("Introdu URL-ul HTTPS al aplicației Google Apps Script.");
        return;
      }
      const { error } = await supabase.from("invitation_integrations").upsert({
        invitation_id: id,
        rsvp_webhook_url: url.href,
      });
      if (error) throw error;
      toast.success("URL-ul webhook a fost salvat!");
    } catch {
      toast.error("URL-ul webhook nu a putut fi salvat.");
    } finally {
      setSaving(false);
    }
  };

  const testWebhook = async () => {
    if (!webhookUrl.trim()) {
      toast.error("Introdu URL-ul webhook mai întâi");
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      await fetch(webhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify({
          fullName: "Test WeddingStudio",
          attending: "YES",
          phone: "0700000000",
          message: "Acesta este un test automat",
          adults: 2,
          children: 0,
          source: "wedding-studio-test",
        }),
        mode: "no-cors",
      });
      setTestResult("success");
      toast.success("Test trimis! Verifică spreadsheet-ul.");
    } catch {
      setTestResult("error");
      toast.error("Eroare la trimiterea testului. Verifică URL-ul.");
    }
    setTesting(false);
  };

  const steps = [
    {
      icon: FileSpreadsheet,
      title: "Creează un Google Spreadsheet",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Deschide Google Sheets și creează un spreadsheet nou.</p>
          <a href="https://sheets.new" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm hover:bg-primary/20 transition-colors">
            <ExternalLink size={14} /> Deschide Google Sheets
          </a>
        </div>
      ),
    },
    {
      icon: FileSpreadsheet,
      title: "Adaugă coloanele obligatorii",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            În prima linie (header), adaugă aceste coloane pe orizontală, de la A la H:
          </p>
          <div className="bg-secondary rounded-xl p-4 overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {REQUIRED_HEADERS.split(/\s+/).map((h) => (
                <div key={h} className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-mono rounded-lg border border-primary/20">
                  {h}
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => copyToClipboard("timestamp\tfullName\tattending\tphone\tmessage\tadults\tchildren\tsource")} className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded-lg hover:bg-accent transition-colors">
            <Copy size={12} /> Copiază headerele (tab-separated)
          </button>
        </div>
      ),
    },
    {
      icon: Code2,
      title: "Adaugă scriptul în Apps Script",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            În Google Sheets, mergi la <strong>Extensions → Apps Script</strong>. Șterge codul existent și lipește scriptul de mai jos:
          </p>
          <div className="relative">
            <pre className="bg-secondary rounded-xl p-4 text-xs text-foreground overflow-auto max-h-64 font-mono leading-relaxed border border-border">
              {APPS_SCRIPT_CODE}
            </pre>
            <button
              onClick={() => copyToClipboard(APPS_SCRIPT_CODE)}
              className="absolute top-2 right-2 p-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors"
            >
              <Copy size={14} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      ),
    },
    {
      icon: FileSpreadsheet,
      title: "Redenumește sheet-ul",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Redenumește tab-ul sheet-ului (în josul paginii) în exact:
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
            <span className="text-primary font-mono font-bold">RSVP_CLEAN</span>
            <button onClick={() => copyToClipboard("RSVP_CLEAN")} className="p-1 hover:bg-primary/20 rounded">
              <Copy size={12} className="text-primary" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground">Numele trebuie să corespundă cu cel din script.</p>
        </div>
      ),
    },
    {
      icon: Rocket,
      title: "Deploy ca Web App",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            În Apps Script, apasă butonul <strong>Deploy → New deployment</strong>:
          </p>
          <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
            <li>Selectează tip: <strong>Web app</strong></li>
            <li>Execute as: <strong>Me</strong></li>
            <li>Who has access: <strong>Anyone</strong></li>
            <li>Apasă <strong>Deploy</strong></li>
            <li>Autorizează accesul când ți se cere</li>
          </ol>
        </div>
      ),
    },
    {
      icon: Link2,
      title: "Introdu URL-ul Web App",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            După deploy, copiază <strong>Web App URL</strong> (cel care se termină cu <code className="text-primary">/exec</code>) și lipește-l aici:
          </p>
          <input
            type="url"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            placeholder="https://script.google.com/macros/s/.../exec"
            className="w-full px-4 py-3 rounded-xl border border-border bg-secondary text-foreground text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex gap-3">
            <button
              onClick={saveWebhookUrl}
              disabled={saving || !webhookUrl.trim()}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {saving ? "Se salvează..." : "Salvează URL-ul"}
            </button>
            <button
              onClick={testWebhook}
              disabled={testing || !webhookUrl.trim()}
              className="flex items-center gap-2 px-5 py-2.5 border border-border text-foreground rounded-xl text-sm hover:bg-accent disabled:opacity-50 transition-colors"
            >
              {testing ? "Se testează..." : "Trimite Test"}
            </button>
          </div>
          {testResult === "success" && (
            <div className="flex items-center gap-2 text-sm text-green-400 bg-green-400/10 px-4 py-2 rounded-lg">
              <Check size={16} /> Cerere de test trimisă. Verifică dacă a apărut în foaia de calcul.
            </div>
          )}
          {testResult === "error" && (
            <div className="text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-lg">
              Eroare la test. Asigură-te că URL-ul este corect și că deploy-ul este activ.
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <Link to={`/admin/rsvp/${id}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft size={14} /> Înapoi la RSVP
      </Link>

      <h2 className="font-display text-2xl font-bold text-foreground mb-2">Configurare RSVP → Google Sheets</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Urmează acești pași pentru a conecta formularul RSVP la un Google Spreadsheet.
      </p>

      <div className="space-y-4 max-w-3xl">
        {steps.map((step, i) => {
          const isActive = i === currentStep;
          const isDone = i < currentStep;
          return (
            <div key={i} className={`rounded-2xl border transition-colors ${isActive ? "border-primary bg-card" : isDone ? "border-primary/30 bg-card/50" : "border-border bg-card/30"}`}>
              <button
                onClick={() => setCurrentStep(i)}
                className="w-full flex items-center gap-4 px-6 py-4 text-left"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isDone ? "bg-primary text-primary-foreground" : isActive ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                  {isDone ? <Check size={18} /> : <step.icon size={18} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground font-mono">Pasul {i + 1}</span>
                  </div>
                  <h3 className={`font-medium text-sm ${isActive || isDone ? "text-foreground" : "text-muted-foreground"}`}>{step.title}</h3>
                </div>
                {isActive ? <ChevronDown size={16} className="text-muted-foreground" /> : <ChevronRight size={16} className="text-muted-foreground" />}
              </button>
              {isActive && (
                <div className="px-6 pb-6 pt-0">
                  <div className="ml-14">
                    {step.content}
                    {i < steps.length - 1 && (
                      <button
                        onClick={() => setCurrentStep(i + 1)}
                        className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        Următorul pas <ChevronRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RsvpConfig;
