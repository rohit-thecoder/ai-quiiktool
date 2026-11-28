import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
const topics=JSON.parse(readFileSync(new URL("../src/content/curriculum.json",import.meta.url),"utf8"));
test("unique topics and 10 distinct concept/application pairs each",()=>{assert.equal(new Set(topics.map(t=>t.slug)).size,topics.length);for(const t of topics){assert.equal(t.cards.length,10);assert.equal(new Set(t.cards.map(c=>c.term)).size,10);for(const c of t.cards){assert.ok(c.answer.length>15);assert.ok(c.scenario.length>15)}}});
test("all 20 curriculum modules have content",()=>assert.equal(new Set(topics.map(t=>t.module)).size,20));
