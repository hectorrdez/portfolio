import type { ComponentProps } from "react";
import { Link, useLocation } from "react-router-dom";

type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** Id de una sección de la landing (sin el `#`). */
  id: string;
};

// On the landing, a plain `#id` anchor (keeps native scroll + focusOnHashChange).
// On a subpage, a router Link back to `/#id`, which the landing handles on mount.
export default function SectionLink({ id, ...args }: SectionLinkProps) {
  const onLanding = useLocation().pathname === "/";

  if (onLanding) {
    return <a href={`#${id}`} {...args} />;
  }

  return <Link to={`/#${id}`} {...args} />;
}
