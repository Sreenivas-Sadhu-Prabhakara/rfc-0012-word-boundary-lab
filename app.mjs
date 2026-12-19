import {inspectWords,worksheet} from './core.mjs';
const $=id=>document.getElementById(id);let current;
function add(parent,tag,text,className){const el=document.createElement(tag);el.textContent=text;if(className)el.className=className;parent.append(el);return el;}
function render(){
  try{
    current=inspectWords($('bits').value,$('width').valueAsNumber,$('last').checked,$('waits').valueAsNumber);$('error').textContent='';$('download').disabled=false;
    $('metrics').replaceChildren();for(const [n,label]of[[current.dataBits,'message bits'],[current.fillSlots,'unknown fill slots'],[current.completed,'complete words']]){const box=add($('metrics'),'div','','metric');add(box,'strong',n);add(box,'span',label);}
    $('status').textContent=current.ended?'The modeled PAD path ends after the host takes the last word.':'Waiting for more input. The model has no end indication to finish a message.';
    $('words').replaceChildren();current.words.forEach((w,i)=>{const card=add($('words'),'div','','card');add(card,'h3',`Word ${i+1} · ${w.complete?'complete':'partial'}`);const row=add(card,'div','','word');for(const bit of w.display)add(row,'span',bit,bit==='?'?'bit fill':'bit');add(card,'p',`${w.dataBits} message bits, ${w.fillSlots} unspecified fill slots${w.complete?'':`, ${current.width-w.dataBits} slots still empty`}.`);});
    $('trace').replaceChildren();current.trace.forEach(s=>add($('trace'),'li',s));
  }catch(e){current=null;$('error').textContent=e.message;$('download').disabled=true;$('metrics').replaceChildren();$('words').replaceChildren();$('trace').replaceChildren();$('status').textContent='Fix the input to inspect words.';}
}
for(const id of ['bits','width','last','waits'])$(id).addEventListener('input',render);
$('calculate').addEventListener('click',render);
$('example').addEventListener('click',()=>{$('bits').value='10110';$('width').value=4;$('waits').value=1;$('last').checked=true;render();});
$('download').addEventListener('click',()=>{if(!current)return;const url=URL.createObjectURL(new Blob([worksheet(current)],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='word-boundaries.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});render();
