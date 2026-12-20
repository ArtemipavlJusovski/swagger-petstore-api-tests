import test from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = (process.env.PETSTORE_BASE_URL ?? 'https://petstore.swagger.io/v2').replace(/\/$/, '');
const REQUEST_TIMEOUT_MS = 15_000;

async function api(method, path, body) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const response = await fetch(BASE_URL + path, {
    method,
    headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const raw = await response.text();
  let data;
  try { data = raw ? JSON.parse(raw) : null; } catch { data = raw; }
  return { status: response.status, headers: response.headers, data, text: raw };
}
function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function assertPet(data, expected) {
  assert.ok(isRecord(data), JSON.stringify(data));
  assert.equal(Number(data.id), expected.id);
  assert.equal(data.name, expected.name);
  assert.deepEqual(data.photoUrls, expected.photoUrls);
  assert.equal(data.status, expected.status);
}
function assertJSON(result) {
  assert.match(result.headers.get('content-type') ?? '', /application\/json/i);
}
function uniqueId() {
  return 1_000_000_000_000 + Math.floor(Math.random() * 800_000_000_000);
}
async function deleteIfExists(id) {
  try { await api('DELETE', '/pet/' + id); }
  catch (error) { console.warn('Cleanup failed: ' + error.message); }
}

test('PET API: positive CRUD lifecycle and query filtering', { timeout: 100_000 }, async (t) => {
  const id = uniqueId();
  const pet = {
    id,
    name: 'Artemi-QA-' + id,
    photoUrls: ['https://example.com/pet-photo.jpg'],
    status: 'available',
  };
  try {
    await t.test('TC-01 POST /pet creates pet', async () => {
      const result = await api('POST', '/pet', pet);
      assert.ok([200, 201].includes(result.status), result.text);
      assertJSON(result);
      assertPet(result.data, pet);
    });
    await t.test('TC-02 GET /pet/{petId} retrieves pet via path parameter', async () => {
      const result = await api('GET', '/pet/' + id);
      assert.equal(result.status, 200, result.text);
      assertJSON(result);
      assertPet(result.data, pet);
    });
    await t.test('TC-03 PUT /pet updates name and status', async () => {
      pet.name = 'Artemi-QA-updated-' + id;
      pet.status = 'sold';
      const result = await api('PUT', '/pet', pet);
      assert.equal(result.status, 200, result.text);
      assertJSON(result);
      assertPet(result.data, pet);
    });
    await t.test('TC-04 GET /pet/{petId} confirms updated data', async () => {
      const result = await api('GET', '/pet/' + id);
      assert.equal(result.status, 200, result.text);
      assertPet(result.data, pet);
    });
    await t.test('TC-05 GET /pet/findByStatus uses query parameter', async () => {
      const result = await api('GET', '/pet/findByStatus?status=sold');
      assert.equal(result.status, 200, result.text.slice(0, 400));
      assertJSON(result);
      assert.ok(Array.isArray(result.data));
      assert.ok(result.data.every((item) => item.status === 'sold'));
    });
    await t.test('TC-06 DELETE /pet/{petId} removes pet', async () => {
      const result = await api('DELETE', '/pet/' + id);
      assert.equal(result.status, 200, result.text);
      const after = await api('GET', '/pet/' + id);
      assert.equal(after.status, 404, after.text);
    });
  } finally { await deleteIfExists(id); }
});

test('TC-07 GET missing pet ID returns 404', async () => {
  const result = await api('GET', '/pet/' + uniqueId());
  assert.equal(result.status, 404, result.text);
});
test('TC-08 GET invalid path ID returns 400 per published specification', async () => {
  const result = await api('GET', '/pet/not-a-number');
  assert.equal(result.status, 400, result.text);
});
test('TC-09 GET invalid status returns 400 per published specification', async () => {
  const result = await api('GET', '/pet/findByStatus?status=invalid-QA-status');
  assert.equal(result.status, 400, result.text.slice(0, 400));
});
test('TC-10 DELETE missing pet ID returns 404', async () => {
  const result = await api('DELETE', '/pet/' + uniqueId());
  assert.equal(result.status, 404, result.text);
});
test('TC-11 unusual Unicode name and empty photo array', { timeout: 35_000 }, async () => {
  const id = uniqueId();
  const pet = { id, name: 'Ää Öö Üü 🐕 ' + 'p'.repeat(160), photoUrls: [], status: 'pending' };
  try {
    const created = await api('POST', '/pet', pet);
    assert.ok([200, 201].includes(created.status), created.text);
    assertJSON(created);
    const fetched = await api('GET', '/pet/' + id);
    assert.equal(fetched.status, 200, fetched.text);
    assertPet(fetched.data, pet);
  } finally { await deleteIfExists(id); }
});
test('TC-12 POST malformed pet missing required fields returns 405 per published specification', async () => {
  const id = uniqueId();
  try {
    const result = await api('POST', '/pet', { id, status: 'available' });
    assert.equal(result.status, 405, result.text);
  } finally {
    // The demo endpoint may accept malformed input and create a pet despite
    // the expected validation error. Clean up even when this test fails.
    await deleteIfExists(id);
  }
});
test('TC-13 GET /store/inventory returns JSON with counts', async () => {
  const result = await api('GET', '/store/inventory');
  assert.equal(result.status, 200, result.text);
  assertJSON(result);
  assert.ok(isRecord(result.data));
  for (const [status, count] of Object.entries(result.data)) {
    assert.equal(typeof status, 'string');
    assert.ok(Number.isInteger(count), 'Inventory count for ' + status);
  }
});
test('TC-14 GET /store/order/0 invalid boundary returns 400', async () => {
  const result = await api('GET', '/store/order/0');
  assert.equal(result.status, 400, result.text);
});