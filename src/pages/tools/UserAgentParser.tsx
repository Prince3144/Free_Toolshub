import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const parse = (ua: string) => {
  const browser = ua.match(/(Chrome|Firefox|Safari|Edge|Opera|MSIE|Trident)[\/\s](\d+)/i);
  const os = ua.match(/(Windows NT|Mac OS X|Linux|Android|iOS|iPhone OS)[\s\/]?([\d._]*)/i);
  const mobile = /Mobile|Android|iPhone|iPad/i.test(ua);
  return {
    "User Agent": ua,
    "Browser": browser ? `${browser[1]} ${browser[2]}` : "Unknown",
    "Operating System": os ? `${os[1].replace("NT", "")} ${os[2]?.replace(/_/g, ".")}` : "Unknown",
    "Device Type": mobile ? "Mobile" : "Desktop",
    "Platform": navigator.platform || "Unknown",
    "Language": navigator.language || "Unknown",
    "Cookies Enabled": navigator.cookieEnabled ? "Yes" : "No",
  };
};

const UserAgentParser = () => {
  const [ua, setUa] = useState(navigator.userAgent);
  const info = parse(ua);

  return (
    <ToolLayout title="User Agent Parser" description="Parse and analyze browser user agent strings.">
      <div className="space-y-4">
        <textarea value={ua} onChange={e => setUa(e.target.value)} className="w-full h-20 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
        <div className="rounded-lg border border-border bg-card divide-y divide-border">
          {Object.entries(info).map(([k, v]) => (
            <div key={k} className="flex p-3 text-sm">
              <span className="w-36 font-medium text-muted-foreground">{k}</span>
              <span className="font-mono break-all">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default UserAgentParser;
