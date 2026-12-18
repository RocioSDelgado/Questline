import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
function session(){
 const html=fs.readFileSync('docs/index.html','utf8');
 const code=html.split('<script>')[1].split('</script>')[0];
 const fields={},data={};
 function node(id){
  return fields[id]??={value:id==='limit'?'17':'',style:{},textContent:'',addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){},pause(){}}
 }
 const context=vm.createContext({cancelAnimationFrame(){},document:{getElementById:node,querySelectorAll:()=>[],querySelector:node,addEventListener(){}},window:{scrollTo(){}},structuredClone,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},confirm:()=>true});
 const run=source=>vm.runInContext(source,context);
 run(code);
 return run
}
test('Questline · crear ruta, superar las islas y repasar',()=>{
 const run=session();
 run("edit();exampleDeck();el('create').onclick()");
 assert.equal(run('book().route.questions.length'),4);
 run('start(0);answer(0,2);answer(0,1)');assert.equal(run('wins'),0);
 run("el('next').onclick();start(-1);answer(-1,1);el('next').onclick()");
 assert.equal(run('player().missed.length'),0);
 for(let i=0;i<5;i++){
  run('start('+i+')');
  for(let j=0;j<(i===4?4:1);j++)run("answer("+i+",1);el('next').onclick()")
 }
 assert.equal(run('player().done.length'),5);assert.equal(run('xp(player())'),230)
});
