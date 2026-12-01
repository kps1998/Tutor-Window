const assert = require("node:assert/strict");
const find = require("./app/src/main/assets/match.js");
const tutors = require("./app/src/main/assets/catalog.js");
const q = {
  subject: "Mathematics",
  start: 990,
  duration: 60,
  day: "Mon",
  budget: 30,
  mode: "Online"
};
assert.deepEqual(find(tutors, q).map(t => t.id), ["t3", "t1"]);
assert.deepEqual(find(tutors, {
  ...q,
  start: 1020
}).map(t => t.id), ["t3", "t1"]);
assert.deepEqual(find(tutors, {
  ...q,
  start: 1021
}).map(t => t.id), ["t3"]);
assert.deepEqual(find(tutors, {
  ...q,
  start: 990,
  budget: 20
}).map(t => t.id), ["t3"]);
assert.deepEqual(find(tutors, {
  ...q,
  day: "Sun"
}), []);
assert.deepEqual(find(tutors, {
  ...q,
  mode: "Studio"
}).map(t => t.id), ["t1"]);
assert.throws( () => find(tutors, {
  ...q,
  start: 1430
}), RangeError);
console.log("7 availability, budget, location and validation cases passed.");
