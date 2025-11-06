import type { Team, Sport } from './types';

// =================================
// כדורגל
// =================================

const FOOTBALL_PREMIER_LEAGUE: Team[] = [
  { name: 'בית"ר ירושלים', colors: { primary: 'yellow', secondary: 'black' } },
  { name: 'בני סכנין', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל באר שבע', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל חדרה', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל חיפה', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל ירושלים', colors: { primary: 'red', secondary: 'black' } },
  { name: 'מ.ס. אשדוד', colors: { primary: 'red', secondary: 'yellow' } },
  { name: 'מכבי בני ריינה', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'מכבי חיפה', colors: { primary: 'green', secondary: 'white' } },
  { name: 'מכבי נתניה', colors: { primary: 'yellow', secondary: 'black' } },
  { name: 'מכבי פתח תקווה', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'מכבי תל אביב', colors: { primary: 'yellow', secondary: 'blue' } },
  { name: 'עירוני קריית שמונה', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'עירוני טבריה', colors: { primary: 'blue', secondary: 'white' } },
];

const FOOTBALL_LEUMIT_LEAGUE: Team[] = [
  { name: 'בני יהודה תל אביב', colors: { primary: 'orange', secondary: 'black' } },
  { name: 'הפועל עכו', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'הפועל עפולה', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'הפועל כפר סבא', colors: { primary: 'green', secondary: 'white' } },
  { name: 'הפועל כפר שלם', colors: { primary: 'green', secondary: 'white' } },
  { name: 'הפועל נוף הגליל', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל פתח תקווה', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'הפועל רמת גן', colors: { primary: 'red', secondary: 'black' } },
  { name: 'הפועל רמת השרון', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'הפועל ראשון לציון', colors: { primary: 'orange', secondary: 'black' } },
  { name: 'הפועל תל אביב', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל אום אל-פחם', colors: { primary: 'red', secondary: 'white' } },
  { name: 'מכבי הרצליה', colors: { primary: 'yellow', secondary: 'blue' } },
  { name: 'מכבי יפו', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'מ.ס. כפר קאסם', colors: { primary: 'red', secondary: 'white' } },
  { name: 'סקציה נס ציונה', colors: { primary: 'orange', secondary: 'white' } },
];

const FOOTBALL_TEAMS: Team[] = [...FOOTBALL_PREMIER_LEAGUE, ...FOOTBALL_LEUMIT_LEAGUE].sort((a, b) => a.name.localeCompare(b.name));


// =================================
// כדורסל
// =================================

const BASKETBALL_PREMIER_LEAGUE: Team[] = [
    { name: 'בני הרצליה', colors: { primary: 'blue', secondary: 'white' } },
    { name: 'הפועל אילת', colors: { primary: 'red', secondary: 'white' } },
    { name: 'הפועל באר שבע/דימונה', colors: { primary: 'red', secondary: 'white' } },
    { name: 'הפועל גליל עליון', colors: { primary: 'blue', secondary: 'white' } },
    { name: 'הפועל חולון', colors: { primary: 'purple', secondary: 'yellow' } },
    { name: 'הפועל ירושלים', colors: { primary: 'red', secondary: 'black' } },
    { name: 'הפועל עפולה', colors: { primary: 'blue', secondary: 'white' } },
    { name: 'הפועל תל אביב', colors: { primary: 'red', secondary: 'white' } },
    { name: 'מכבי עירוני רמת גן', colors: { primary: 'purple', secondary: 'white' } },
    { name: 'מכבי תל אביב', colors: { primary: 'yellow', secondary: 'blue' } },
    { name: 'עירוני קריית אתא', colors: { primary: 'blue', secondary: 'white' } },
    { name: 'עירוני נס ציונה', colors: { primary: 'orange', secondary: 'white' } },
];

const BASKETBALL_LEUMIT_LEAGUE: Team[] = [
  { name: 'א.ס. רמת השרון', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'אליצור אשקלון', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'אליצור נתניה', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'אליצור שומרון', colors: { primary: 'green', secondary: 'white' } },
  { name: 'הפועל גלבוע גליל', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל כפר קאסם', colors: { primary: 'red', secondary: 'white' } },
  { name: 'הפועל מגדל העמק-יזרעאל', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'הפועל נהריה', colors: { primary: 'purple', secondary: 'white' } },
  { name: 'מכבי חיפה', colors: { primary: 'green', secondary: 'white' } },
  { name: 'מכבי מעלה אדומים', colors: { primary: 'blue', secondary: 'white' } },
  { name: 'מכבי ראשון לציון', colors: { primary: 'orange', secondary: 'white' } },
  { name: 'מכבי רחובות', colors: { primary: 'purple', secondary: 'white' } },
  { name: 'מכבי עירוני רעננה', colors: { primary: 'blue', secondary: 'white' } },
];

const BASKETBALL_TEAMS: Team[] = [...BASKETBALL_PREMIER_LEAGUE, ...BASKETBALL_LEUMIT_LEAGUE].sort((a, b) => a.name.localeCompare(b.name));


export const SPORTS_DATA: Record<Sport, { name: string, teams: Team[] }> = {
    football: {
        name: 'כדורגל',
        teams: FOOTBALL_TEAMS,
    },
    basketball: {
        name: 'כדורסל',
        teams: BASKETBALL_TEAMS,
    }
};
