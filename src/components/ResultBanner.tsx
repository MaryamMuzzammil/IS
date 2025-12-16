import { cn } from "@/lib/utils";
import { ShieldCheck, ShieldAlert, ShieldQuestion } from "lucide-react";

interface ResultBannerProps {
  status: "safe" | "phishing" | "suspicious" | null;
  method?: string;
}

export const ResultBanner = ({ status, method }: ResultBannerProps) => {
  if (!status) return null;

  const config = {
    safe: {
      bg: "bg-success/10 border-success/40",
      text: "text-success",
      glow: "glow-success",
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Website Appears Safe",
      description: "No immediate threats detected. Always exercise caution.",
    },
    phishing: {
      bg: "bg-destructive/10 border-destructive/40",
      text: "text-destructive",
      glow: "glow-danger",
      icon: <ShieldAlert className="w-8 h-8" />,
      title: "⚠️ Phishing Website Detected",
      description: method || "Multiple risk factors identified.",
    },
    suspicious: {
      bg: "bg-warning/10 border-warning/40",
      text: "text-warning",
      glow: "",
      icon: <ShieldQuestion className="w-8 h-8" />,
      title: "Suspicious Activity Detected",
      description: "Proceed with caution. Some risk factors present.",
    },
  };

  const c = config[status];

  return (
    <div
      className={cn(
        "glass rounded-xl p-6 border-2 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4",
        c.bg,
        c.glow
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn("p-3 rounded-full bg-background/50", c.text)}>
          {c.icon}
        </div>
        <div className="flex-1">
          <h3 className={cn("text-xl font-bold mb-1", c.text)}>{c.title}</h3>
          <p className="text-muted-foreground">{c.description}</p>
        </div>
      </div>
    </div>
  );
};
