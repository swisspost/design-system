import { dateToIso, isoToDate, isValidDate, stringToDate } from '../date-utils';

describe('date-utils', () => {
  describe('isoToDate', () => {
    it.each(['2026-01-31', '2026-02-28', '2024-02-29', '2026-12-31'])(
      'should convert the existing date %s',
      isoDate => {
        expect(dateToIso(isoToDate(isoDate))).toBe(isoDate);
      },
    );

    it.each(['2026-02-31', '2026-02-29', '2026-04-31', '2026-13-01', '2026-00-10', '2026-01-00'])(
      'should not roll the impossible date %s over to another date',
      isoDate => {
        expect(isValidDate(isoToDate(isoDate))).toBe(false);
      },
    );
  });

  describe('stringToDate', () => {
    it('should convert an existing date', () => {
      expect(dateToIso(stringToDate('28.02.2026', 'd.m.y', false))).toBe('2026-02-28');
      expect(dateToIso(stringToDate('02/28/2026', 'm/d/y', false))).toBe('2026-02-28');
    });

    it('should not roll an impossible date over to another date', () => {
      expect(isValidDate(stringToDate('31.02.2026', 'd.m.y', false))).toBe(false);
      expect(isValidDate(stringToDate('02/31/2026', 'm/d/y', false))).toBe(false);
    });

    it('should use the Gregorian leap years for the Buddhist calendar', () => {
      expect(dateToIso(stringToDate('29/02/2567', 'd/m/y', true))).toBe('2024-02-29');
      expect(isValidDate(stringToDate('29/02/2566', 'd/m/y', true))).toBe(false);
    });
  });
});
