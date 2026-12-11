const P = { fill: 'none', stroke: '#b98a3e', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
export function ProgramIcon({ name }: { name: string }) {
  const paths: Record<string, JSX.Element> = {
    arrival: <><rect x="6" y="14" width="36" height="24" rx="2" /><path d="M6 16l18 13 18-13" /></>,
    ceremony: <><path d="M24 6v8M20 10h8M10 40V24l14-10 14 10v16M18 40V30a6 6 0 0112 0v10M6 40h36" /></>,
    cocktail: <><path d="M10 12h20l-10 12zM20 24v14M14 38h12M32 20l8-8" /><circle cx="36" cy="30" r="5" /></>,
    dinner: <><circle cx="24" cy="24" r="13" /><circle cx="24" cy="24" r="8" /><path d="M7 10v12M11 10v12M9 22v16M40 10c-3 4-3 12 0 14v14" /></>,
    dance: <><circle cx="24" cy="26" r="13" /><path d="M11 26h26M24 13v26M15 17c6 4 12 4 18 0M15 35c6-4 12-4 18 0M24 6v4" /></>,
    party: <><path d="M10 40l6-20 14 14zM22 14l2-6M30 18l6-4M32 10l2 4" /></>,
  }
  return <svg viewBox="0 0 48 48" width="44" height="44" {...P}>{paths[name] ?? paths.party}</svg>
}
