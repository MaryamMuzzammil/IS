import { cn } from "@/lib/utils";

interface ShieldIconProps {
  status?: "idle" | "scanning" | "safe" | "danger";
  className?: string;
}

export const ShieldIcon = ({ status = "idle", className }: ShieldIconProps) => {
  const statusColors = {
    idle: "text-primary",
    scanning: "text-primary animate-pulse",
    safe: "text-success",
    danger: "text-destructive",
  };

  const glowClasses = {
    idle: "",
    scanning: "drop-shadow-[0_0_20px_hsl(174,72%,50%)]",
    safe: "drop-shadow-[0_0_25px_hsl(142,72%,45%)]",
    danger: "drop-shadow-[0_0_25px_hsl(0,72%,55%)]",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "w-20 h-20 transition-all duration-500",
        statusColors[status],
        glowClasses[status],
        className
      )}
    >
      <path
        d="M12 2L4 6v5c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {status === "safe" && (
        <path
          d="M9 12l2 2 4-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-[draw_0.5s_ease-out_forwards]"
        />
      )}
      {status === "danger" && (
        <>
          <path
            d="M12 8v4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="15" r="1" fill="currentColor" />
        </>
      )}
      {(status === "idle" || status === "scanning") && (
        <path
          d="M12 8v8M8 12h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
      )}
    </svg>
  );
};
