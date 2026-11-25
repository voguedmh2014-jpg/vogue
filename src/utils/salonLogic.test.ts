import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRANCH_CALL_OPTIONS,
  GALLERY_ITEMS,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from '../data/salonData';
import {
  computeWordAlpha,
  computeWordFillProgress,
  formatStatValue,
  isRecordModeSearch,
  nextIndex,
  prevIndex,
  resolveActiveSection,
} from './salonLogic';

test('GALLERY_ITEMS contains the 4 ordered studio showcase tiles', () => {
  assert.deepEqual(
    GALLERY_ITEMS.map((item) => item.caption),
    ["MEN'S STYLING", 'HAIRCUT', 'HAIR COLOUR', 'NAIL EXTENSIONS'],
  );
});

test('branch call links, secondary phone number, and WhatsApp URL match spec', () => {
  assert.equal(PHONE_PRIMARY.whatsapp, 'https://wa.me/918762137704');
  assert.equal(PHONE_SECONDARY.display, '91086 17612');
  assert.equal(PHONE_SECONDARY.href, 'tel:+919108617612');
  assert.deepEqual(
    BRANCH_CALL_OPTIONS.map((o) => ({ label: o.label, href: o.href })),
    [
      { label: 'KADRI', href: 'tel:+918762137704' },
      { label: 'MANNAGUDDA', href: 'tel:+919108617612' },
    ],
  );
});

test('carousel index helpers wrap cleanly in both directions', () => {
  assert.equal(nextIndex(0, 3), 1);
  assert.equal(nextIndex(2, 3), 0);
  assert.equal(prevIndex(0, 3), 2);
  assert.equal(prevIndex(1, 3), 0);
});

test('formatStatValue preserves decimal places for 4.5 and integers for 14/245', () => {
  assert.equal(formatStatValue(4.5, 1), '4.5');
  assert.equal(formatStatValue(4.46, 1), '4.5');
  assert.equal(formatStatValue(14, 0), '14');
  assert.equal(formatStatValue(244.8, 0), '245');
});

test('computeWordFillProgress & computeWordAlpha transition cleanly from 0 to 1', () => {
  const vh = 900;
  const height = 200;
  assert.equal(computeWordFillProgress(vh * 0.9, height, vh), 0);
  assert.equal(computeWordFillProgress(vh * 0.45 - height, height, vh), 1);
  assert.ok(computeWordFillProgress(vh * 0.55, height, vh) > 0.3);

  assert.equal(computeWordAlpha(0, 20, 0), 0.22);
  assert.equal(computeWordAlpha(19, 20, 1), 1);
});

test('resolveActiveSection picks latest passed anchor and supports ?rec=1 detection', () => {
  const anchors = [
    { id: 'services', top: 1416 },
    { id: 'about', top: 2280 },
    { id: 'gallery', top: 2860 },
    { id: 'contact', top: 4011 },
  ];
  assert.equal(resolveActiveSection(anchors, 0), '');
  assert.equal(resolveActiveSection(anchors, 1300), 'services');
  assert.equal(resolveActiveSection(anchors, 2200), 'about');
  assert.equal(resolveActiveSection(anchors, 3950), 'contact');

  assert.equal(isRecordModeSearch('?rec=1'), true);
  assert.equal(isRecordModeSearch('?rec=0'), false);
  assert.equal(isRecordModeSearch(''), false);
});
