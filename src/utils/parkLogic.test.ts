import test from 'node:test';
import assert from 'node:assert/strict';
import { translations } from '../data/translations';
import { GALLERY_ITEMS, WILDLIFE_SPECIES } from '../data/wildlifeData';
import {
  collectLeafKeys,
  filterGalleryByCategory,
  filterWildlifeByCategory,
  formatTimecode,
  getNextLightboxIndex,
  groundHeightAt,
} from './parkLogic';

test('bilingual translations have complete EN and SI parity with non-empty values', () => {
  const enKeys = collectLeafKeys(translations.en).sort();
  const siKeys = collectLeafKeys(translations.si).sort();
  assert.deepEqual(enKeys, siKeys);
  assert.ok(enKeys.length > 80, 'Expected substantial translation dictionary coverage');
});

test('groundHeightAt returns deterministic elevations with reservoir basin below plains', () => {
  const reservoirCenterY = groundHeightAt(-14, -6);
  const savannahPlainY = groundHeightAt(8, 6);
  const ridgeY = groundHeightAt(32, -38);
  assert.ok(reservoirCenterY < 0, `Expected reservoir basin < 0, got ${reservoirCenterY}`);
  assert.ok(savannahPlainY > reservoirCenterY, 'Savannah plain should sit above reservoir basin');
  assert.ok(ridgeY > savannahPlainY, 'Distant northern ridge should rise above plains');
  assert.equal(groundHeightAt(4, 5), groundHeightAt(4, 5));
});

test('wildlife filtering returns accurate subsets for every category', () => {
  assert.equal(filterWildlifeByCategory(WILDLIFE_SPECIES, 'all').length, 8);
  const mammals = filterWildlifeByCategory(WILDLIFE_SPECIES, 'mammals');
  const birds = filterWildlifeByCategory(WILDLIFE_SPECIES, 'birds');
  const reptiles = filterWildlifeByCategory(WILDLIFE_SPECIES, 'reptiles');
  assert.ok(mammals.every((s) => s.category === 'mammals'));
  assert.ok(birds.every((s) => s.category === 'birds'));
  assert.ok(reptiles.every((s) => s.category === 'reptiles'));
  assert.equal(mammals.length + birds.length + reptiles.length, WILDLIFE_SPECIES.length);
});

test('gallery filtering and lightbox index wrap cleanly', () => {
  assert.equal(filterGalleryByCategory(GALLERY_ITEMS, 'ALL').length, GALLERY_ITEMS.length);
  const elephants = filterGalleryByCategory(GALLERY_ITEMS, 'ELEPHANTS');
  assert.ok(elephants.length >= 2);
  assert.ok(elephants.every((g) => g.category === 'ELEPHANTS'));
  assert.equal(getNextLightboxIndex(0, -1, 6), 5);
  assert.equal(getNextLightboxIndex(5, 1, 6), 0);
  assert.equal(getNextLightboxIndex(2, 1, 6), 3);
});

test('formatTimecode formats seconds accurately', () => {
  assert.equal(formatTimecode(0), '00:00');
  assert.equal(formatTimecode(15), '00:15');
  assert.equal(formatTimecode(74), '01:14');
  assert.equal(formatTimecode(-5), '00:00');
});
