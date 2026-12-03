"use client";
import { useEffect, useState } from "react";
import { redeemPrintCode } from "@/app/(portal)/portal/print-code-actions";
import { PrintButton } from "./print-button";

/** Staff print freely. For students and parents copying is off and each print needs a code that works once. */
export function StudyPrint({ item, locked, phone }: { item: string; locked: boolean; phone?: string }) {
  const [ask, setAsk] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const contact = phone ? `the school on ${phone}` : "the school office";

  useEffect(() => {
    if (!locked) return;
    const typing = (e: Event) => e.target instanceof Element && !!e.target.closest("input, textarea, select, [contenteditable]");
    const stop = (e: Event) => { if (!typing(e)) e.preventDefault(); };
    const keys = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === "p" || key === "s") { e.preventDefault(); e.stopPropagation(); setAsk(true); return; }
      if (["c", "x", "a", "u"].includes(key) && !typing(e)) e.preventDefault();
    };
    const events = ["copy", "cut", "contextmenu", "dragstart"] as const;
    events.forEach((n) => document.addEventListener(n, stop, true));
    document.addEventListener("keydown", keys, true);
    document.body.classList.add("no-copy");
    document.body.dataset.printNotice = `This study material is protected. To print it, ask ${contact} for a code.`;
    return () => {
      events.forEach((n) => document.removeEventListener(n, stop, true));
      document.removeEventListener("keydown", keys, true);
      document.body.classList.remove("no-copy", "print-allowed");
      delete document.body.dataset.printNotice;
    };
  }, [locked, contact]);

  if (!locked) return <PrintButton label="Print" />;
  const close = () => { setAsk(false); setCode(""); setMessage(""); };

  async function redeem(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const r = await redeemPrintCode(code, item);
      if (!r.ok) { setMessage(r.error ?? "Something went wrong. Please try again."); return; }
      close();
      document.body.classList.add("print-allowed");
      const shut = () => document.body.classList.remove("print-allowed");
      window.addEventListener("afterprint", shut, { once: true });
      setTimeout(shut, 120_000);
      setTimeout(() => window.print(), 100);
    } catch {
      setMessage("No connection. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" className="btn btn-primary btn-sm no-print" onClick={() => setAsk(true)}>Print</button>
      {ask && (
        <div className="code-veil no-print" role="dialog" aria-modal="true" aria-labelledby="code-title" onKeyDown={(e) => e.key === "Escape" && close()}>
          <form className="code-box" onSubmit={redeem}>
            <h2 id="code-title" className="text-xl">Print this material</h2>
            <p>Please ask {contact} for a print code.</p>
            <p className="text-sm font-bold">Your code works once only. If you cancel the print window, you will need a new code.</p>
            <label className="text-sm font-semibold" htmlFor="print-code">Print code</label>
            <input id="print-code" className="input uppercase tracking-widest" value={code} onChange={(e) => setCode(e.target.value)} placeholder="XXXX-XXXX" autoFocus autoComplete="off" required />
            {message && <p role="alert" className="text-sm font-semibold text-bad">{message}</p>}
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-primary" disabled={busy}>{busy ? "Please wait…" : "Use code and print"}</button>
              <button type="button" className="btn btn-ghost" onClick={close}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
