import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("public catalog does not import full curriculum client-side",()=>{assert.ok(!read("src/components/library.tsx").startsWith('"use client"'));assert.ok(!read("src/components/catalog.tsx").includes("@/lib/curriculum"))});
test("question explanations are server-rendered and interactive labs load on demand",()=>{assert.ok(!read("src/components/question-list.tsx").startsWith('"use client"'));assert.ok(read("src/components/question-disclosure.tsx").includes("open&&lab"));assert.ok(read("src/components/question-lab.tsx").includes("dynamic("))});
