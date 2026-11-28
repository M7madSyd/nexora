import { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

// Plain anchor: full-page navigation (no client-side routing) for maximum
// compatibility with in-app webviews (WhatsApp/Safari on iOS).
export default function HardLink({ href, children, ...rest }: Props) {
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
