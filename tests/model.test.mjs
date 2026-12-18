import test from 'node:test';
import assert from 'node:assert/strict';
import {hero,xp,mission,finish,readDeck,starter} from '../src/model.ts';
test('Las cuatro islas cubren toda la ruta y la torre las reúne',()=>{
 for(let n=4;n<=40;n++)assert.deepEqual([0,1,2,3].flatMap(i=>mission(n,i)),mission(n,4))
});
test('Repetir una misión no duplica XP',()=>{const h=hero();finish(h,0,3,3);finish(h,0,3,3);assert.equal(xp(h),60);assert.deepEqual(h.done,[0])});
test('La torre exige al menos el 80 %',()=>{const h=hero();assert.equal(finish(h,4,9,12),false);assert.equal(finish(h,4,10,12),true)});
test('Editor de rutas y validación de duplicados',()=>{
 const raw=starter.questions.map(q=>q.join('|')).join('\n');assert.deepEqual(readDeck(raw),starter.questions);
 assert.throws(()=>readDeck(raw+'\n'+raw));assert.throws(()=>readDeck('Texto sin formato'))
});
