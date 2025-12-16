import { cn } from "@/lib/utils";
import { Check, X, AlertTriangle } from "lucide-react";

interface FeatureCardProps {
  label: string;
  value: string | number;
  status: "safe" | "warning" | "danger";
  icon?: React.ReactNode;
}

export const FeatureCard = ({ label, value, status, icon }: FeatureCardProps) => {
  const statusConfig = {
    safe: {
      bg: "bg-success/10 border-success/30",
      text: "text-success",
      icon: <Check className="w-4 h-4" />,
    },
    warning: {
      bg: "bg-warning/10 border-warning/30",
      text: "text-warning",
      icon: <AlertTriangle className="w-4 h-4" />,
    },
    danger: {
      bg: "bg-destructive/10 border-destructive/30",
      text: "text-destructive",
      icon: <X className="w-4 h-4" />,
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "glass rounded-lg p-4 border transition-all duration-300 hover:scale-[1.02]",
        config.bg
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={cn("flex items-center gap-1", config.text)}>
          {icon || config.icon}
        </span>
      </div>
      <div className="font-mono text-lg font-semibold text-foreground">
        {value}
      </div>
    </div>
  );
};
