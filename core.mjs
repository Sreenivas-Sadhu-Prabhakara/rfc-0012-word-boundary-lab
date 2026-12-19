export function inspectWords(text, width, last=true, waits=0) {
  if(typeof text!=='string') throw new TypeError('Enter binary text.');
  if(text.length>2048) throw new RangeError('Keep the input under 2,048 characters.');
  if(!Number.isInteger(width)||width<1||width>64) throw new RangeError('Word width must be a whole number from 1 to 64.');
  if(!Number.isInteger(waits)||waits<0||waits>5) throw new RangeError('Wait samples must be a whole number from 0 to 5.');
  if(typeof last!=='boolean') throw new TypeError('Last-bit selection must be true or false.');
  const bits=text.replace(/\s/g,'');
  if(/[^01]/.test(bits)) throw new Error('Use only 0, 1 and whitespace.');
  if(bits.length>256) throw new RangeError('Use at most 256 message bits.');
  const words=[],trace=[];
  let current='',dataCount=0,pad=false;
  function accept(){
    const number=words.length+1;
    trace.push(`Word ${number} is full: request that the host take it (INREQST asserted).`);
    for(let i=0;i<waits;i++)trace.push(`Word ${number}: consumer has not taken the word; wait sample ${i+1}.`);
    words.push({display:current,dataBits:dataCount,fillSlots:width-dataCount,complete:true});
    trace.push(`Host takes word ${number}; clear INREQST.`);
    current='';dataCount=0;
    if(pad)trace.push('PAD is set: the modeled receive path ends after the word is taken.');
    else trace.push('No end indication: clear the counter and await another incoming bit.');
  }
  for(let i=0;i<bits.length;i++){
    if(last&&i===bits.length-1){pad=true;trace.push('Last-bit indication on the final supplied bit: set PAD.');}
    current+=bits[i];dataCount++;
    trace.push(`Shift message bit ${i+1} (${bits[i]}); ${current.length}/${width} slots occupied.`);
    if(current.length===width)accept();
  }
  if(current.length&&pad){
    while(current.length<width){current+='?';trace.push(`PAD loop: shift one unspecified fill slot (?); ${current.length}/${width} slots occupied.`);}
    accept();
  } else if(current.length){
    words.push({display:current,dataBits:dataCount,fillSlots:0,complete:false});
    trace.push('Incomplete word: wait for more incoming bits. No host word request yet.');
  }
  if(!bits.length)trace.push('No incoming bits. Wait for input; no encoded empty message is assumed.');
  const fillSlots=words.reduce((sum,w)=>sum+w.fillSlots,0),completed=words.filter(w=>w.complete).length;
  return {bits,width,last,waits,words,trace,dataBits:bits.length,fillSlots,completed,ended:bits.length>0&&last};
}
export function worksheet(r){
  return ['Word Boundary Lab — original educational interpretation',`Input: ${r.bits||'(empty)'}; width: ${r.width}; last-bit indication: ${r.last}; consumer wait samples: ${r.waits}`,`Data bits: ${r.dataBits}; unspecified fill slots: ${r.fillSlots}; complete words: ${r.completed}`,r.ended?'Modeled PAD path complete.':'Waiting for additional input.',...r.words.map((w,i)=>`Word ${i+1}: ${w.display} (${w.complete?'complete':'partial'})`),'',...r.trace,'','? means unspecified fill, not zero. Word-width threshold and sample waits are teaching assumptions. No hardware timing or LAST path modeled.','RFC 12 status UNKNOWN. https://www.rfc-editor.org/rfc/rfc12.txt'].join('\n');
}
