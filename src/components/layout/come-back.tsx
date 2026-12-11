import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComeBackProps {
  to?: string;
  label?: string;
  className?: string;
  wrapperClassName?: string;
}

const defaultClassName =
  "border border-border bg-transparent text-foreground hover:border-foreground/40 hover:bg-muted focus-visible:ring-ring focus-visible:ring-offset-background";

export const ComeBack = ({
  to = "/",
  label = "Come back",
  className,
  wrapperClassName,
}: ComeBackProps) => (
  <div className={cn("relative z-10 flex justify-center px-4 py-12 sm:py-16", wrapperClassName)}>
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        className ?? defaultClassName
      )}
    >
      <ArrowLeft
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
        aria-hidden="true"
      />
      {label}
    </Link>
  </div>
);
