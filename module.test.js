// module.test.js
import mut from './module.js'; // MUT = Module Under Test

//
// ---- div() TEST CASES ----
//
test('div() divides two positive numbers', () => {
  const expected = 5;
  const got = mut.div(10, 2);
  expect(got).toBe(expected);
});

test('div() handles negative numbers', () => {
  const expected = -4;
  const got = mut.div(-8, 2);
  expect(got).toBe(expected);
});

test('div() handles division by zero', () => {
  const got = mut.div(5, 0);
  expect(got).toBe(Infinity); // JavaScript behavior
});

test('div() handles zero divided by number', () => {
  const got = mut.div(0, 10);
  expect(got).toBe(0);
});

//
// ---- containsNumbers() TEST CASES ----
//
test('containsNumbers() detects numbers in a string', () => {
  const got = mut.containsNumbers('abc123');
  expect(got).toBe(true);
});

test('containsNumbers() returns false when there are no numbers', () => {
  const got = mut.containsNumbers('hello');
  expect(got).toBe(false);
});

test('containsNumbers() works with mixed symbols', () => {
  const got = mut.containsNumbers('!@#4$%');
  expect(got).toBe(true);
});

test('containsNumbers() handles empty strings', () => {
  const got = mut.containsNumbers('');
  expect(got).toBe(false);
});

