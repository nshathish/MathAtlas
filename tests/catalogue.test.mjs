import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {subjects,availableLessons,plannedCount,sidebarFor} from '../src/config/subjects.ts';
import {quizzes} from '../src/lib/quizzes.ts';
const docs=new URL('../src/content/docs/',import.meta.url);
test('subject registry IDs, lesson paths, quizzes and content files are consistent',()=>{
 assert.equal(new Set(subjects.map(s=>s.id)).size,subjects.length);
 for(const s of subjects){
  assert.ok(existsSync(new URL(`subjects/${s.id}/index.mdx`,docs)));
  const lessons=availableLessons(s);assert.equal(new Set(lessons.map(l=>l.path)).size,lessons.length);
  for(const l of lessons){const file=new URL(`subjects/${s.id}/${l.path}.mdx`,docs);assert.ok(existsSync(file),file.pathname);const source=readFileSync(file,'utf8');assert.ok(source.includes(`subject="${s.id}"`));assert.ok(source.includes(`lesson="${l.path}"`));if(l.quiz)assert.ok(quizzes[l.quiz]?.length);}
  const groups=sidebarFor(s).items.slice(1);
  const noteGroup=groups.find(c=>c.label==='Supplementary notes');
  assert.equal(groups.filter(c=>c.label!=='Supplementary notes').flatMap(c=>c.items).length,lessons.length);
  assert.equal(noteGroup?.items.length??0,s.notes?.length??0);
  for(const note of s.notes??[]){
    const file=new URL(`subjects/${s.id}/${note.path}.mdx`,docs);
    assert.ok(existsSync(file),file.pathname);
    assert.ok(!lessons.some(l=>l.path===note.path));
    const source=readFileSync(file,'utf8');
    assert.match(source,/^prev: false$/m);assert.match(source,/^next: false$/m);
    assert.ok(noteGroup.items.some(i=>i.slug===`subjects/${s.id}/${note.path}`));
  }
 }
});
test('initial subject retains the published lessons and complete learning pathway',()=>{const s=subjects.find(s=>s.id==='algebraic-graph-theory');assert.ok(s);assert.ok(availableLessons(s).length>=5);assert.ok(plannedCount(s)>=21);});
test('spectral route covers all six stages with usable quiz answers',()=>{
 const s=subjects.find(s=>s.id==='algebraic-graph-theory');
 assert.deepEqual(s.chapters.map(c=>c.id),['graphs','linear','spectra','bounds','laplacian','research']);
 const lessons=availableLessons(s);
 assert.equal(lessons.length,25);
 assert.equal(lessons[0].path,'graphs/first');
 for(const l of lessons) for(const [question,options,correct,why] of quizzes[l.quiz]){
 assert.ok(question && options[correct] && why);
 assert.ok(options.length>=2);
 }
});

test('study dates stay off lesson pages and chapter headings', () => {
  const subject = subjects.find(s => s.id === 'algebraic-graph-theory');
  const date = /\bthe \d{1,2}(?:st|nd|rd|th)\b|\b\d{1,2}\s+(?:Dec(?:ember)?|Jan(?:uary)?)\b/i;
  for (const chapter of subject.chapters) assert.doesNotMatch(chapter.title, date);
  for (const lesson of availableLessons(subject)) {
    const file = new URL(`subjects/${subject.id}/${lesson.path}.mdx`, docs);
    const content = readFileSync(file, 'utf8');
    assert.doesNotMatch(content, date, lesson.path);
  }
});
