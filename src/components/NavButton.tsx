
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  label: string;
  href?: string;
};

export function NavButton({
  icon: Icon,
  label,
  href = "/",
}: Props) {
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
    >
      <Icon size={18} />
      <span>{label}</span>
    </Link>
  );
}
