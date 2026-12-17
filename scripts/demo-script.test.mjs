import assert from "node:assert/strict";
import { scriptTurn, extract, slotsFrom, OPENING } from "../src/lib/demo/script.js";
let f = {}, a = "issue", r;
r = scriptTurn(f, a, "my AC stopped cooling"); assert.equal(r.fields.issue, "AC not cooling"); assert.equal(r.asking, "urgency");
r = scriptTurn(r.fields, r.asking, "hmm"); assert.equal(r.asking, "urgency"); assert.match(r.reply, /prioritize/);
r = scriptTurn(r.fields, r.asking, "Yes, right now"); assert.equal(r.fields.urgency, "Urgent"); assert.equal(r.asking, "zip");
r = scriptTurn(r.fields, r.asking, "it's 7870"); assert.equal(r.asking, "zip"); assert.match(r.reply, /5-digit/);
r = scriptTurn(r.fields, r.asking, "78701"); assert.equal(r.fields.zip, "78701"); assert.equal(r.asking, "name");
r = scriptTurn(r.fields, r.asking, "my name is maria lopez"); assert.equal(r.fields.name, "Maria Lopez"); assert.equal(r.offerSlots, true); assert.match(r.reply, /Thanks, Maria/);
// several fields in one message, and chips
r = scriptTurn({}, "issue", "furnace is out, 30301, urgent"); assert.deepEqual([r.fields.issue, r.fields.zip, r.fields.urgency, r.asking], ["No heat", "30301", "Urgent", "name"]);
r = scriptTurn({}, "issue", "Something else"); assert.equal(r.asking, "issue"); assert.match(r.reply, /In a few words/);
r = scriptTurn({}, "issue", "asdf"); assert.match(r.reply, /didn't quite/);
r = scriptTurn({ issue: "Repair" }, "urgency", "No, it can wait"); assert.equal(r.fields.urgency, "Standard");
assert.equal(extract("my number is 123456", "zip").zip, undefined);
assert.equal(extract("no", "name").name, undefined);
assert.equal(extract("Ok 12", "name").name, undefined);
// slots: Friday afternoon -> Mon, Mon, Tue ; urgent Tuesday morning -> Today
assert.deepEqual(slotsFrom(new Date(2026, 11, 18, 16), false), ["Mon 10am", "Mon 1pm", "Tue 8am"]);
assert.deepEqual(slotsFrom(new Date(2026, 11, 15, 9), true), ["Today 4pm", "Wed 8am", "Wed 10am"]);
assert.deepEqual(slotsFrom(new Date(2026, 11, 19, 9), true), ["Mon 10am", "Mon 1pm", "Tue 8am"]); // Saturday: no same-day
console.log("script tests pass");
