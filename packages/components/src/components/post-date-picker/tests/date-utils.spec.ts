import { dateToIso, dateToString, getDateFormat, stringToDate } from '../date-utils';

describe('date formatting', () => {
  it.each(['my-MM', 'ne-NP'])('round-trips an ISO date for %s', locale => {
    const date = new Date(2026, 1, 15);
    const formatted = dateToString(date, locale);
    const parsed = stringToDate(formatted, getDateFormat(locale, false), false);

    expect(dateToIso(parsed)).toBe('2026-02-15');
  });
});
