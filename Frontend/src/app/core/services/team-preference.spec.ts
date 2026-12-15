import { describe, it, expect } from 'vitest';
import { normalizeTeamPreference } from './team-preference';
describe('team preference aliases', () => {
  const teams = [
    { teamId: 'red_bull', name: 'Red Bull' },
    { teamId: 'rb', name: 'RB F1 Team' },
  ];
  it('matches old names to the current catalog without mixing distinct teams', () => {
    expect(normalizeTeamPreference('Red Bull Racing', teams)).toBe('Red Bull');
    expect(normalizeTeamPreference('Oracle Red Bull Racing', teams)).toBe('Red Bull');
    expect(normalizeTeamPreference('rb', teams)).toBe('RB F1 Team');
  });
  it('preserves an unavailable option rather than overwriting the user preference', () => {
    expect(normalizeTeamPreference('Historic team', teams)).toBe('Historic team');
  });
});
