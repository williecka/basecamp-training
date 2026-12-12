import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createSession,completeSession,periodSessions,summarize,weekStats,initial,validateBackup} from '../dist/engine.js';
import {menuIds} from '../dist/menu-categories.js';
import {buildCourse,frameAt} from '../dist/follow-course.js';
const make=(id,date,uid=id)=>createSession(id,date,'start',uid);

test('week crosses December, month uses calendar year, lifetime counts distinct days',()=>{
 const d=initial(),date='2027-01-01',partial=make('easy','2027-01-02','partial');
 partial.items[0].sets[0]={value:'2.5',done:true,weight:''};
 d.sessions=[completeSession(make('full_roll','2026-12-31')),completeSession(make('A',date)),completeSession(make('B',date)),completeSession(make('easy',date)),partial,make('A','2027-01-03','empty'),completeSession(make('full_roll','2027-01-04','next')),completeSession(make('easy','2026-01-04','old'))];
 const week=weekStats(d,date),month=summarize(periodSessions(d,date,'month')),all=summarize(periodSessions(d,date,'all'));
 assert.deepEqual([week.strength,week.bike,week.roll,week.rollSeconds,week.active],[1,1,1,440,3]);
 assert.equal(week.minutes,22.5);
 assert.deepEqual(periodSessions(d,date,'month').map(s=>s.id),['A','B','easy','partial','empty','next']);
 assert.equal(month.active,3);assert.equal(month.sets,week.sets);
 assert.deepEqual([all.active,all.roll,all.bike,all.rollSeconds],[5,2,2,880]);
 assert.equal(summarize(periodSessions(d,'2028-02-29','month')).active,0);
});
test('recovery has its own category, images, sides, edited seconds, no double counting',()=>{
 for(const level of ['start','build','challenge']){
  assert.deepEqual(menuIds('roll',level),['full_roll']);
  assert.ok(menuIds('all',level).includes('full_roll'));
  for(const other of ['bike','guy','dumbbell'])assert.ok(!menuIds(other,level).includes('full_roll'));
 }
 const s=make('full_roll','2026-12-12'),c=buildCourse(s);
 const work=c.segments.filter(x=>x.kind==='roll');
 assert.equal(work.length,11);
 assert.deepEqual(work.map(x=>x.side),[...Array(5).fill(['left','right']).flat(),'']);
 for(const x of work)assert.ok(fs.existsSync(new URL('../dist/'+frameAt(x,5).src,import.meta.url)));
 s.items[0].sets[0].done=true;s.items[1].sets[0].value='15';
 const replay=buildCourse(s);
 assert.equal(replay.totalSeconds,525);
 assert.equal(replay.segments[1].side,'right');
 assert.equal(replay.segments[1].seconds,15);
 const d=initial();d.sessions=[s];
 assert.deepEqual(validateBackup(d).sessions,d.sessions);
 assert.equal(summarize(d.sessions).roll,0);
 assert.equal(summarize(d.sessions).rollSeconds,40);
 assert.deepEqual(summarize([completeSession(s)]),{roll:1,rollSeconds:415,strength:0,bike:0,sets:0,minutes:0,active:1});
 for(const value of ['-1','2.5','91']){
  s.items[1].sets[0].value=value;
  assert.throws(()=>buildCourse(s));assert.throws(()=>validateBackup(d));assert.throws(()=>completeSession(s));
 }
});
