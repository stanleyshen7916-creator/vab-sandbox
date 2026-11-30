import { sign3 } from "../src/sign3.js";
import assert from "node:assert/strict";
assert.equal(sign3(5), 1);
assert.equal(sign3(-3), -1);
assert.equal(sign3(0), 0);
console.log("ok");
