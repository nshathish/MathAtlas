import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {subjects,availableLessons,plannedCount,sidebarFor} from '../src/config/subjects.mjs';
import {quizzes} from '../src/lib/quizzes.mjs';
const docs=new URL('../src/content/docs/',import.meta.url);
test('subject registry IDs, lesson paths, quizzes and content files are consistent',()=>{
 assert.equal(new Set(subjects.map(s=>s.id)).size,subjects.length);
 for(const s of subjects){
  assert.ok(existsSync(new URL(`subjects/${s.id}/index.mdx`,docs)));
  const lessons=availableLessons(s);assert.equal(new Set(lessons.map(l=>l.path)).size,lessons.length);
  for(const l of lessons){const file=new URL(`subjects/${s.id}/${l.path}.mdx`,docs);assert.ok(existsSync(file),file.pathname);const source=readFileSync(file,'utf8');assert.ok(source.includes(`subject="${s.id}"`));assert.ok(source.includes(`lesson="${l.path}"`));if(l.quiz)assert.ok(quizzes[l.quiz]?.length);}
  assert.equal(sidebarFor(s).items.slice(1).flatMap(c=>c.items).length,lessons.length);
 }
});
test('initial subject retains the published lessons and complete learning pathway',()=>{const s=subjects.find(s=>s.id==='algebraic-graph-theory');assert.ok(s);assert.ok(availableLessons(s).length>=5);assert.ok(plannedCount(s)>=21);});
