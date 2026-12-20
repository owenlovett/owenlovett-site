type NewTabLinkProps = {
  href: string;
  children: string;
  className?: string;
};

export function NewTabLink({ href, children, className }: NewTabLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true" className="text-[0.85em]">&nbsp;↗</span>
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
