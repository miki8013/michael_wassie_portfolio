"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDownToLine, Check, Copy, ImagePlus, Link2, Share2, Sparkles, X } from "lucide-react";

declare global {
  interface Window { QRCode?: new (element: HTMLElement, options: Record<string, unknown>) => { clear: () => void }; }
}

const QR_SCRIPT = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
const SIZE = 320;

export default function QRStudioPage() {
  const qrRef = useRef<HTMLDivElement>(null);
  const logoInput = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("https://michaelwassie.online");
  const [foreground, setForeground] = useState("#111827");
  const [background, setBackground] = useState("#ffffff");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoName, setLogoName] = useState("");
  const [scriptReady, setScriptReady] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (window.QRCode) { setScriptReady(true); return; }
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${QR_SCRIPT}"]`);
    const script = existing ?? document.createElement("script");
    const ready = () => setScriptReady(true);
    script.addEventListener("load", ready);
    if (!existing) { script.src = QR_SCRIPT; script.async = true; document.body.appendChild(script); }
    return () => script.removeEventListener("load", ready);
  }, []);

  useEffect(() => {
    if (!scriptReady || !qrRef.current || !window.QRCode) return;
    qrRef.current.innerHTML = "";
    if (!value.trim()) return;
    try {
      new window.QRCode(qrRef.current, {
        text: value.trim(), width: SIZE, height: SIZE,
        colorDark: foreground, colorLight: background,
        correctLevel: window.QRCode.CorrectLevel?.H ?? 2,
      });
    } catch { setMessage("This content could not be encoded. Try a shorter value."); }
  }, [value, foreground, background, scriptReady]);

  const makeImage = useCallback(async () => {
    const source = qrRef.current?.querySelector("canvas");
    if (!source) throw new Error("QR code is not ready yet.");
    const output = document.createElement("canvas");
    output.width = SIZE; output.height = SIZE;
    const ctx = output.getContext("2d");
    if (!ctx) throw new Error("Could not prepare the image.");
    ctx.fillStyle = background; ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.drawImage(source, 0, 0, SIZE, SIZE);
    if (logo) {
      const image = new Image(); image.src = logo;
      await new Promise<void>((resolve, reject) => { image.onload = () => resolve(); image.onerror = () => reject(new Error("Logo could not be loaded.")); });
      const logoSize = SIZE * 0.22;
      const x = (SIZE - logoSize) / 2; const y = (SIZE - logoSize) / 2;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.roundRect(x - 9, y - 9, logoSize + 18, logoSize + 18, 12); ctx.fill();
      ctx.drawImage(image, x, y, logoSize, logoSize);
    }
    return new Promise<Blob>((resolve, reject) => output.toBlob(blob => blob ? resolve(blob) : reject(new Error("Image export failed.")), "image/png"));
  }, [background, logo]);

  const download = async () => {
    try {
      const blob = await makeImage();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a"); anchor.href = url; anchor.download = "my-branded-qr.png"; anchor.click();
      URL.revokeObjectURL(url); setMessage("Your QR code has been downloaded.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Download failed."); }
  };

  const share = async () => {
    try {
      const blob = await makeImage();
      const file = new File([blob], "my-branded-qr.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: "My QR code", text: value });
      } else {
        await navigator.clipboard.writeText(value);
        setMessage("Sharing files is not supported here. The QR destination was copied instead.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setMessage(error instanceof Error ? error.message : "Sharing failed.");
    }
  };

  const addLogo = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setMessage("Choose an image file."); return; }
    if (file.size > 5 * 1024 * 1024) { setMessage("Please choose an image under 5 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => { setLogo(String(reader.result)); setLogoName(file.name); setMessage(""); };
    reader.readAsDataURL(file);
  };

  const copyValue = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setMessage("Clipboard access is unavailable in this browser."); }
  };

  return (
    <main className="min-h-screen bg-[#f6f7fb] px-4 py-8 text-slate-900 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="text-sm font-semibold tracking-tight text-slate-500 hover:text-slate-900">← Back to portfolio</a>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"><Sparkles size={14} /> Free QR Code Studio</div>
        </header>
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-indigo-600">Create · Brand · Share</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Your link, <span className="text-indigo-600">your brand.</span></h1>
          <p className="mt-4 text-base leading-7 text-slate-500">Create a custom QR code in seconds. Add your logo, choose your colors, then download or share it anywhere.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center justify-between"><h2 className="text-lg font-semibold">Customize your QR</h2><span className="text-xs text-slate-400">01 / SETUP</span></div>
            <label className="mb-2 block text-sm font-semibold">Content</label>
            <div className="relative">
              <Link2 className="absolute left-4 top-4 text-slate-400" size={18} />
              <textarea value={value} onChange={e => setValue(e.target.value)} rows={3} placeholder="Paste a website URL or type any text..." className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50" />
            </div>
            <p className="mt-2 text-xs text-slate-400">Works with websites, plain text, email addresses, phone numbers and more.</p>

            <div className="my-7 border-t border-slate-100" />
            <div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-semibold">Brand logo</h3><span className="text-xs text-slate-400">OPTIONAL</span></div>
            {logo ? <div className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3">
              <img src={logo} alt="Uploaded logo" className="h-12 w-12 rounded-xl object-contain" />
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{logoName}</p><p className="text-xs text-slate-400">Centered in your QR code</p></div>
              <button onClick={() => { setLogo(null); setLogoName(""); }} aria-label="Remove logo" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-red-500"><X size={18} /></button>
            </div> : <button onClick={() => logoInput.current?.click()} className="flex w-full items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm font-medium text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50"><ImagePlus size={20} className="text-indigo-600" /> Upload your logo <span className="text-xs font-normal text-slate-400">PNG, JPG, SVG · max 5 MB</span></button>}
            <input ref={logoInput} type="file" accept="image/*" className="hidden" onChange={e => addLogo(e.target.files?.[0])} />

            <div className="my-7 border-t border-slate-100" />
            <h3 className="mb-4 text-sm font-semibold">QR colors</h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="rounded-2xl border border-slate-200 p-3"><span className="mb-2 block text-xs text-slate-500">Pattern</span><span className="flex items-center gap-2"><input type="color" value={foreground} onChange={e => setForeground(e.target.value)} className="h-9 w-10 cursor-pointer rounded-lg border-0 bg-transparent" /><span className="text-sm font-medium uppercase">{foreground}</span></span></label>
              <label className="rounded-2xl border border-slate-200 p-3"><span className="mb-2 block text-xs text-slate-500">Background</span><span className="flex items-center gap-2"><input type="color" value={background} onChange={e => setBackground(e.target.value)} className="h-9 w-10 cursor-pointer rounded-lg border-0 bg-transparent" /><span className="text-sm font-medium uppercase">{background}</span></span></label>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {[["Classic","#111827","#ffffff"],["Ocean","#075985","#e0f2fe"],["Forest","#166534","#f0fdf4"],["Berry","#86198f","#fdf4ff"]].map(([name, fg, bg]) => <button key={name} onClick={() => { setForeground(fg); setBackground(bg); }} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-indigo-300">{name}</button>)}
            </div>
          </section>

          <section className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:sticky lg:top-8">
            <div className="mb-6 flex items-center justify-between"><h2 className="text-lg font-semibold">Live preview</h2><span className="text-xs text-slate-400">02 / EXPORT</span></div>
            <div className="flex min-h-[370px] flex-col items-center justify-center rounded-3xl bg-[#f6f7fb] p-5">
              <div className="relative rounded-2xl p-3 shadow-sm" style={{ background }}>
                <div ref={qrRef} className="min-h-[320px] min-w-[320px] [&_canvas]:block [&_img]:hidden" />
                {logo && <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border-[5px] border-white bg-white p-1 shadow-sm"><img src={logo} alt="" className="max-h-full max-w-full object-contain" /></div>}
                {!value.trim() && <div className="absolute inset-3 flex items-center justify-center rounded-xl bg-white/90 text-sm text-slate-400">Enter content to generate</div>}
              </div>
              <p className="mt-5 max-w-full truncate text-center text-xs text-slate-500">{value || "Your QR destination will appear here"}</p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600"><Check size={13} /> High error correction for logo support</div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={download} disabled={!value.trim() || !scriptReady} className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"><ArrowDownToLine size={17} /> Download PNG</button>
              <button onClick={share} disabled={!value.trim() || !scriptReady} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"><Share2 size={17} /> Share</button>
            </div>
            <button onClick={copyValue} disabled={!value.trim()} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-50"><Copy size={15} /> {copied ? "Copied!" : "Copy destination"}</button>
            {message && <p role="status" className="mt-3 rounded-xl bg-indigo-50 px-3 py-2 text-center text-xs text-indigo-700">{message}</p>}
            {!scriptReady && <p className="mt-3 text-center text-xs text-slate-400">Loading QR generator…</p>}
          </section>
        </div>
        <footer className="mt-8 text-center text-xs text-slate-400">Made for creators and businesses · QR codes are generated in your browser</footer>
      </div>
    </main>
  );
}
