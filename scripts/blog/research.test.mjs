// node scripts/blog/research.test.mjs
import assert from "node:assert";
import { relevant, last28Days } from "./research.mjs";

assert(relevant("zapier", "zapier login"));
assert(!relevant("zapier", "zappos shoes"));
assert(!relevant("real estate lead follow up", "homes for sale"));
assert(!relevant("real estate lead follow up", "lead pipe"));
assert(!relevant("real estate lead follow up", "zillow real estate"));
assert(relevant("real estate lead follow up", "real estate lead generation"));
assert(relevant("patient intake automation", "patient intake form"));

const now = Date.UTC(2026, 11, 23);
const row = (days, Impressions) => ({ Date: `/Date(${now - days * 864e5})/`, Impressions });
assert.equal(last28Days([], now), null);
assert.equal(last28Days([row(70, 24)], now), null); // old data only: unmeasured, not 24
assert.equal(last28Days([row(4, 10), row(11, 5), row(32, 7), row(70, 24)], now), 15);
console.log("ok");
