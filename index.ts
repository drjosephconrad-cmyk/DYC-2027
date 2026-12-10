// Supabase Edge Function: send-sms  (Africa's Talking)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

function normPhone(raw: string): string | null {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("256")) d = d.slice(3);
  else if (d.startsWith("0")) d = d.slice(1);
  if (d.length !== 9) return null;
  return "+256" + d;
}
const title = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405);

  try {
    const { kind, reg, phone } = await req.json();
    if (!["registered", "paid"].includes(kind) || !reg || !phone) return json({ ok: false, error: "bad_request" }, 400);
    const to = normPhone(phone);
    if (!to) return json({ ok: false, error: "bad_phone" }, 400);
    const regNo = String(reg).trim().toUpperCase();

    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // Only send to a phone that matches the registration (stops misuse of this endpoint)
    const { data, error } = await sb.rpc("get_portal", { p_reg: regNo, p_phone: String(phone).trim() });
    if (error || !data) return json({ ok: false, error: "not_found" }, 403);

    if (kind === "paid") {
      const paid = data.payment_status === "Paid" || (data.balance !== undefined && Number(data.balance) <= 0);
      if (!paid) return json({ ok: true, skipped: "not_paid" });
    }

    // One SMS per registration per kind
    const ins = await sb.from("sms_log").insert({ reg_number: regNo, kind, phone: to });
    if (ins.error) {
      if ((ins.error as any).code === "23505") return json({ ok: true, skipped: "duplicate" });
      return json({ ok: false, error: "log_failed" }, 500);
    }

    const site = (Deno.env.get("SITE_URL") || "").replace(/\/$/, "");
    const first = title(String(data.full_name || "").split(" ")[0] || "Friend");
    const message = kind === "registered"
      ? `HDYC 2027: Hi ${first}, you are registered. Reg no: ${regNo}. Pay by Mobile Money, then submit your transaction ID in My Portal: ${site}/pass.html?ref=${regNo}`
      : `HDYC 2027: Payment confirmed for ${regNo}. Your QR pass is active. See you at Mpasaana, 5-9 Jan! ${site}/pass.html?ref=${regNo}`;

    const sandbox = (Deno.env.get("AT_ENV") || "sandbox") === "sandbox";
    const url = sandbox
      ? "https://api.sandbox.africastalking.com/version1/messaging"
      : "https://api.africastalking.com/version1/messaging";
    const form = new URLSearchParams({ username: Deno.env.get("AT_USERNAME") || "sandbox", to, message });
    const sender = Deno.env.get("AT_SENDER_ID");
    if (sender) form.set("from", sender);

    const res = await fetch(url, {
      method: "POST",
      headers: { apiKey: Deno.env.get("AT_API_KEY") || "", Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });
    const out = await res.json().catch(() => ({}));
    const rec = out?.SMSMessageData?.Recipients?.[0];
    const ok = !!rec && rec.status === "Success";

    if (!ok) {
      await sb.from("sms_log").delete().eq("reg_number", regNo).eq("kind", kind); // allow a retry
      return json({ ok: false, error: "provider", detail: rec?.status || out?.SMSMessageData?.Message || res.status }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: "server", detail: String(e) }, 500);
  }
});
