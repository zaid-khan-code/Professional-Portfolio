import type { ReactNode } from "react";
export function B({
  children,
  type = "TEXT_TYPE",
  className = "",
  as: Tag = "div",
}: {
  children?: ReactNode;
  type?: string;
  className?: string;
  as?: "div" | "span" | "p";
}) {
  return (
    <Tag className={className} data-build={type}>
      {children}
    </Tag>
  );
}
