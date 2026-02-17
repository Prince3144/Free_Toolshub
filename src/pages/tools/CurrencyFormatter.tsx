import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const currencies = ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "INR", "BRL", "KRW", "MXN"];

const CurrencyFormatter = () => {
  const [amount, setAmount] = useState("1234567.89");
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");
  const [copied, setCopied] = useState("");

  const locales = ["en-US", "en-GB", "de-DE", "fr-FR", "ja-JP", "zh-CN", "pt-BR", "ko-KR", "hi-IN", "es-MX"];

  const formatted = (() => {
    try { return new Intl.NumberFormat(locale, { style: "currency", currency }).format(Number(amount)); }
    catch { return "Invalid"; }
  })();

  const copy = (val: string) => { navigator.clipboard.writeText(val); setCopied(val); setTimeout(() => setCopied(""), 1500); };

  return (
    <ToolLayout title="Currency Formatter" description="Format numbers as currency in different locales.">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="text-sm text-muted-foreground">Amount</label><input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div><label className="text-sm text-muted-foreground">Currency</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm">{currencies.map(c => <option key={c}>{c}</option>)}</select></div>
          <div><label className="text-sm text-muted-foreground">Locale</label>
            <select value={locale} onChange={e => setLocale(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm">{locales.map(l => <option key={l}>{l}</option>)}</select></div>
        </div>
        <div className="rounded-lg border border-border bg-card p-6 text-center">
          <p className="text-3xl font-bold text-primary">{formatted}</p>
          <Button size="sm" variant="ghost" onClick={() => copy(formatted)} className="mt-2 gap-1">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}{copied ? "Copied" : "Copy"}</Button>
        </div>
      </div>
    </ToolLayout>
  );
};

export default CurrencyFormatter;
