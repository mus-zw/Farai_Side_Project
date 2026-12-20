/// <reference types="node" />
import test from 'node:test';
import assert from 'node:assert/strict';
import { deviceGlass, isAppleDevice } from './device';

test('Apple devices are detected from the user agent or platform', () => {
  assert.equal(isAppleDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15'), true);
  assert.equal(isAppleDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15'), true);
  assert.equal(isAppleDevice('Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'), false);
  assert.equal(isAppleDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0'), false);
  assert.equal(isAppleDevice('Mozilla/5.0 (Linux; Android 14; Pixel 8)', 'MacIntel'), false);
  assert.equal(isAppleDevice('', 'iPhone'), true);
});

test('device glass follows Reduce Transparency and Increase Contrast', () => {
  assert.equal(deviceGlass({ reducedTransparency: true, moreContrast: true }), 0);
  assert.equal(deviceGlass({ reducedTransparency: false, moreContrast: true }), 30);
  assert.equal(deviceGlass({ reducedTransparency: false, moreContrast: false }), 60);
});
