export const Pill = ({ href, children, download }: { href: string; children: React.ReactNode; download?: string }) =>
  <a className="pill" href={href} target={download ? undefined : '_blank'} rel="noreferrer" download={download}>{children}</a>
