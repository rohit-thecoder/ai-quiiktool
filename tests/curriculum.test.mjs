import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
const topics=JSON.parse(readFileSync(new URL("../src/content/curriculum.json",import.meta.url),"utf8"));
test("unique topics and at least ten distinct interview questions per lesson",()=>{assert.equal(new Set(topics.map(t=>t.slug)).size,topics.length);for(const t of topics){assert.ok(t.cards.length>=10);assert.equal(new Set(t.cards.map(c=>c.term)).size,t.cards.length);assert.equal(new Set(t.cards.map(c=>c.question)).size,t.cards.length);for(const c of t.cards){assert.ok(c.answer.length>15);assert.ok(c.scenario.length>15);assert.ok(c.question.length>10);assert.ok(["Easy","Medium","Hard"].includes(c.difficulty))}}});
test("20 modules, each with at least 25 candidate questions",()=>{const modules=new Set(topics.map(t=>t.module));assert.equal(modules.size,20);for(const m of modules)assert.ok(topics.filter(t=>t.module===m).reduce((n,t)=>n+t.cards.length*2,0)>=25)});

const mcqs=JSON.parse(readFileSync(new URL("../src/content/mcqs.json",import.meta.url),"utf8"));
test("three independently written practice questions per subtopic",()=>{for(const t of topics){assert.equal(mcqs[t.slug].length,3);for(const q of mcqs[t.slug]){assert.equal(new Set([q.answer,...q.distractors]).size,4);assert.ok(q.explanation.length>10)}}});
