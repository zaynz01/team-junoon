export type Status = 'confirmed' | 'pending';
export type Fact<T> = { value: T | null; status: Status; asOf?: string; note?: string };

const ok = <T,>(value: T, note?: string): Fact<T> => ({ value, status: 'confirmed', note });
const tbd = <T,>(note: string): Fact<T> => ({ value: null, status: 'pending', note });

export const facts = {
  team: {
    name: ok('Team Junoon'),
    college: ok('Highbrow College, Karachi'),
    foundingPartner: ok('Highbrow College', 'Official Founding Partner & Academic Patron providing foundational seed funding and institutional support'),
    competition: ok("Race Pakistan '27"),
    memberCount: ok(6),
  },
  contact: {
    whatsappE164: ok('923180028649'),
    whatsappDisplay: ok('+92 318 0028649'),
    email: ok('teamjunoonhb@gmail.com'),
    instagram: ok('teamjunoon.hb'),
  },
  funding: {
    publicLine: ok('Anchored by Founding Partner Highbrow College. Raising balance from corporate partners.'),
    campaignTargetPkr: ok(150000, 'Campaign target. Raising balance from corporate partners.'),
  },
  event: {
    startDateISO: ok('2027-01-30', 'Race Pakistan 2027 Competition'),
    endDateISO: ok('2027-01-31'),
    venue: ok('Expo Centre Karachi'),
    paddockNumber: tbd<string>('Assigned later by MARKAZ.'),
  },
  metrics: {
    totalViews: ok(180000, 'Instagram Insights verified total views across content network'),
    campusStudents: ok(800, 'Highbrow College student body reach'),
    expoFootfall: ok(700, 'Expected attendees and teams at Expo Centre Karachi'),
  },
  engineering: {
    targetTimeSeconds: ok(1.0, 'Target time across 20-metre track'),
    chassisMaterial: ok('Official High-Density Foam Block'),
    manufacturing: ok('CNC Router Precision Milling'),
  },
} as const;
