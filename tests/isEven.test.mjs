import { isEven } from "../src/isEven.js";
import assert from "node:assert/strict";
assert.equal(isEven(4), true);
assert.equal(isEven(7), false);
assert.equal(isEven(0), true);
assert.equal(isEven(-2), true);
console.log("ok");
