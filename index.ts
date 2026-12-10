// Supabase Edge Function: momo-pay (MTN MoMo Collections: requestToPay)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

const ENV = Deno.env.get("MOMO_ENV") || "sandbox"; // "sandbox" or "production"
const SANDBOX = ENV === "sandbox";
const BASE = SANDBOX ? "https://sandbox.momodeveloper.mtn.com" : "https://proxy.momoapi.mtn.com";
const TARGET = SANDBOX ? "sandbox" : (Deno.env.get("MOMO_TARGET") || "mtnuganda");
const CURRENCY = SANDBOX ? "EUR" : "UGX"; // the MTN sandbox only accepts EUR
const SUBKEY = Deno.env.get("MOMO_SUBSCRIPTION_KEY") || "";

function msisdn(raw: string): string | null {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("256")) d = d.slice(3);
  else if (d.startsWith("0")) d = d.slice(1);
  return d.length === 9 ? "256" + d : null;
}

async function getToken(): Promise<string> {
  const basic = btoa(`${Deno.env.get("MOMO_API_USER")}:${Deno.env.get("MOMO_API_KEY")}`);
  const r = await fetch(`${BASE}/collection/token/`, {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Ocp-Apim-Subscription-Key": SUBKEY },
  });
  const j = await r.json().catch(() => ({}));
  if (!j.access_token) throw new Error("token_failed:" + r.status);
  return j.access_token;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  // ---- One-time sandbox setup: open .../momo-pay?k=YOUR_SETUP_KEY in a browser ----
  if (req.method === "GET") {
    const setup = Deno.env.get("MOMO_SETUP_KEY") || "";
    const k = new URL(req.url).searchParams.get("k");
    if (!SANDBOX || !setup || k !== setup) return json({ ok: false, error: "forbidden" }, 403);
    const id = crypto.randomUUID();
    const r1 = await fetch(`${BASE}/v1_0/apiuser`, {
      method: "POST",
      headers: { "X-Reference-Id": id, "Ocp-Apim-Subscription-Key": SUBKEY, "Content-Type": "application/json" },
      body: JSON.stringify({ providerCallbackHost: "example.com" }),
    });
    if (r1.status !== 201) return json({ ok: false, step: "apiuser", status: r1.status, detail: await r1.text() }, 502);
    const r2 = await fetch(`${BASE}/v1_0/apiuser/${id}/apikey`, { method: "POST", headers: { "Ocp-Apim-Subscription-Key": SUBKEY } });
    const j2 = await r2.json().catch(() => ({}));
    return json({ ok: !!j2.apiKey, MOMO_API_USER: id, MOMO_API_KEY: j2.apiKey || null });
  }

  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405);

  try {
    const body = await req.json();
    const action = body.action;
    const regNo = String(body.reg || "").trim().toUpperCase();
    const phone = String(body.phone || "").trim();
    if (!regNo || !phone) return json({ ok: false, error: "bad_request" }, 400);

    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: me, error: meErr } = await sb.rpc("get_portal", { p_reg: regNo, p_phone: phone });
    if (meErr || !me) return json({ ok: false, error: "not_found" }, 403);

    // ---------------- START ----------------
    if (action === "start") {
      const due = Number(me.balance);
      if (!(due > 0)) return json({ ok: false, error: "nothing_due" });
      const payer = msisdn(body.payer || phone);
      if (!payer) return json({ ok: false, error: "bad_payer" }, 400);

      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const recent = await sb.from("momo_payments").select("ref", { count: "exact", head: true })
        .eq("reg_number", regNo).gte("created_at", since);
      if ((recent.count || 0) >= 3) return json({ ok: false, error: "too_many" });

      const ref = crypto.randomUUID();
      const ins = await sb.from("momo_payments").insert({ ref, reg_number: regNo, phone, payer, amount: due });
      if (ins.error) return json({ ok: false, error: "log_failed" }, 500);

      const token = await getToken();
      const r = await fetch(`${BASE}/collection/v1_0/requesttopay`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`, "X-Reference-Id": ref, "X-Target-Environment": TARGET,
          "Ocp-Apim-Subscription-Key": SUBKEY, "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: String(due), currency: CURRENCY, externalId: regNo,
          payer: { partyIdType: "MSISDN", partyId: payer },
          payerMessage: "HDYC 2027 registration fee", payeeNote: `Registration ${regNo}`,
        }),
      });
      if (r.status !== 202) {
        await sb.from("momo_payments").update({ status: "FAILED" }).eq("ref", ref);
        return json({ ok: false, error: "provider", status: r.status, detail: (await r.text()).slice(0, 200) }, 502);
      }
      return json({ ok: true, ref, amount: due });
    }

    // ---------------- STATUS ----------------
    if (action === "status") {
      const ref = String(body.ref || "");
      const { data: row } = await sb.from("momo_payments").select("*").eq("ref", ref).eq("reg_number", regNo).maybeSingle();
      if (!row) return json({ ok: false, error: "unknown_ref" }, 404);
      if (row.applied) return json({ ok: true, status: "SUCCESSFUL" });

      const token = await getToken();
      const r = await fetch(`${BASE}/collection/v1_0/requesttopay/${ref}`, {
        headers: { Authorization: `Bearer ${token}`, "X-Target-Environment": TARGET, "Ocp-Apim-Subscription-Key": SUBKEY },
      });
      const s = await r.json().catch(() => ({}));
      const status = String(s.status || "PENDING").toUpperCase();
      if (status !== row.status) await sb.from("momo_payments").update({ status }).eq("ref", ref);

      if (status === "SUCCESSFUL") {
        if (s.amount !== undefined && Number(s.amount) !== Number(row.amount)) return json({ ok: false, error: "amount_mismatch" }, 409);
        // claim exactly once
        const claim = await sb.from("momo_payments").update({ applied: true }).eq("ref", ref).eq("applied", false).select("ref");
        if (claim.data && claim.data.length) {
          const rec = await sb.rpc("record_payment", {
            p_reg: regNo, p_amount: Number(row.amount), p_method: "MTN Mobile Money",
            p_reference: "MOMO-" + ref.slice(0, 8).toUpperCase(), p_note: "MTN MoMo API",
          });
          if (rec.error) {
            await sb.from("momo_payments").update({ applied: false }).eq("ref", ref);
            return json({ ok: false, error: "record_failed", detail: rec.error.message }, 500);
          }
        }
      }
      return json({ ok: true, status, reason: s.reason?.code || null });
    }

    return json({ ok: false, error: "bad_action" }, 400);
  } catch (e) {
    return json({ ok: false, error: "server", detail: String(e) }, 500);
  }
});
// Supabase Edge Function: send-sms (Africa's Talking)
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
