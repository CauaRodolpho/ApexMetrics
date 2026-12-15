export function teamKey(value: string): string {
  const key = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const aliases: Record<string, string> = {
    redbullracing: 'redbull',
    oracleredbullracing: 'redbull',
    mercedesamgpetronasf1team: 'mercedes',
    mclarenf1team: 'mclaren',
    scuderiaferrari: 'ferrari',
  };
  return aliases[key] ?? key;
}
export function normalizeTeamPreference(
  value: string,
  teams: { teamId: string; name: string }[],
): string {
  const key = teamKey(value);
  return (
    teams.find((team) => teamKey(team.name) === key || teamKey(team.teamId) === key)?.name ?? value
  );
}
