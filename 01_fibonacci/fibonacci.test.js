const fibs = require('./fibonacci');
const fibsRec = require('./fibonacci');

test('n=1', () => {
  expect(fibs(1)).toEqual([0]);
});

test('n=2', () => {
  expect(fibs(2)).toEqual([0, 1]);
});

test('n=5', () => {
  expect(fibs(5)).toEqual([0, 1, 1, 2, 3]);
});

test('n=8', () => {
  expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});


test('n=4', () => {
  expect(fibsRec(1)).toEqual([0]);
});

test('n=10', () => {
  expect(fibsRec(2)).toEqual([0, 1]);
});

test('n=6', () => {
  expect(fibsRec(5)).toEqual([0, 1, 1, 2, 3]);
});

test('n=1', () => {
  expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});