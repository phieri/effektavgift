import assert from 'node:assert/strict';
import test from 'node:test';
import { parseCompaniesData, parseCompanyData } from '../src/tariff.ts';

const company = {
  id: 'example-grid',
  name: 'Example Grid',
  highLoadMonths: [11, 12, 1],
  highLoadHours: { start: 7, end: 21 },
  highLoadWeekdays: true,
  coordinates: { lat: 59.3, lng: 18.0 },
};

test('parses valid company data into a defensive copy', () => {
  const parsed = parseCompanyData(company);

  assert.deepEqual(parsed, company);
  assert.notStrictEqual(parsed.highLoadMonths, company.highLoadMonths);
  assert.notStrictEqual(parsed.highLoadHours, company.highLoadHours);
  assert.notStrictEqual(parsed.coordinates, company.coordinates);
  assert.equal(parseCompanyData({ ...company, effectiveDate: '2026-03-01' }).effectiveDate, '2026-03-01');
});

test('rejects invalid company configuration', () => {
  assert.throws(() => parseCompanyData(null), TypeError);
  assert.throws(() => parseCompanyData({ ...company, id: '../unsafe' }), TypeError);
  assert.throws(
    () => parseCompanyData({ ...company, highLoadHours: { start: 22, end: 7 } }),
    TypeError,
  );
  assert.throws(() => parseCompanyData({ ...company, highLoadMonths: [13] }), TypeError);
  assert.throws(
    () => parseCompanyData({ ...company, coordinates: { lat: 91, lng: 18 } }),
    TypeError,
  );
  assert.throws(
    () => parseCompanyData({ ...company, effectiveDate: 'not-a-date' }),
    TypeError,
  );
  assert.throws(
    () => parseCompanyData({ ...company, effectiveDate: '2026-02-31' }),
    TypeError,
  );
});

test('requires company collections to be arrays', () => {
  assert.deepEqual(parseCompaniesData([company]), [company]);
  assert.throws(() => parseCompaniesData({}), TypeError);
});
