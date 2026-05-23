import { cn } from "@/lib/utils";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  isVerified?: boolean;
}

const sizeMap = {
  xs: "w-6 h-6 text-xs",
  sm: "w-8 h-8 text-sm",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function getGradient(name: string): string {
  const gradients = [
    "from-primary to-accent",
    "from-accent to-primary",
    "from-primary via-accent to-primary",
    "from-blue-500 to-purple-600",
    "from-violet-500 to-fuchsia-500",
    "from-indigo-500 to-purple-600",
  ];
  const idx = name.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

export function Avatar({
  name,
  src,
  size = "md",
  className,
  isVerified,
}: AvatarProps) {
  const sizeClass = sizeMap[size];
  const gradient = getGradient(name);

  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-display font-semibold text-white",
          `bg-gradient-to-br ${gradient}`,
          sizeClass,
        )}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          getInitials(name)
        )}
      </div>
      {isVerified && (
        <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-primary rounded-full border-2 border-background flex items-center justify-center">
          <svg
            viewBox="0 0 10 10"
            className="w-2 h-2 fill-white"
            aria-hidden="true"
          >
            <path
              d="M8.5 2.5L4 7.5 1.5 5"
              stroke="white"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </div>
  );
}
