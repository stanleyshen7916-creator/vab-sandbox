import { clamp } from "../src/clamp.js";
import assert from "node:assert/strict";
assert.equal(clamp(5, 0, 10), 5);
assert.equal(clamp(-3, 0, 10), 0);
assert.equal(clamp(42, 0, 10), 10);
assert.equal(clamp(0, 0, 10), 0);
console.log("ok");
