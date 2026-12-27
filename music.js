// The record: a short, soft loop written for this site and played by the browser. No recording is used.
const Music=(()=>{
const BEAT=60/74,BAR=BEAT*4,hz=n=>440*2**((n-69)/12);
// Eight bars: bass note, chord, and a sparse tune as [beat, note, length]
const BARS=[[38,[57,61,64,66],[[0,78,1.5],[2.5,76,.5],[3,73,1]]],[35,[57,61,62,66],[[1,74,1],[2,73,2]]],[31,[55,59,62,66],[[.5,71,.5],[1,74,1],[2.5,78,1.5]]],[33,[55,59,62,64],[[1,76,2.5]]],
 [38,[57,61,64,66],[[0,81,1],[1.5,78,.5],[2,76,2]]],[42,[57,61,64,69],[[1,73,.5],[1.5,74,.5],[2,76,1.5]]],[31,[55,59,62,66],[[0,74,1],[1.5,71,.5],[2,69,2]]],[33,[55,59,61,64],[[1.5,71,.5],[2,73,2]]]];
function note(c,out,t,f,len,vol,type,cut){const o=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter();o.type=type;o.frequency.value=f;l.type="lowpass";l.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(vol*.35,t+len*.5);g.gain.exponentialRampToValueAtTime(.0004,t+len+.35);o.connect(l);l.connect(g);g.connect(out);o.start(t);o.stop(t+len+.4)}
function bar(c,out,t,i){const[b,ch,tune]=BARS[i%8];note(c,out,t,hz(b),BEAT*1.6,.20,"sine",400);note(c,out,t+BEAT*2.5,hz(b+7),BEAT,.12,"sine",400);
 for(const[at,len,v]of[[0,2.2,.05],[2.5,1.2,.032]])ch.forEach((n,k)=>{note(c,out,t+at*BEAT+k*.018,hz(n),len*BEAT,v,"triangle",1500);note(c,out,t+at*BEAT+k*.018,hz(n+12),len*BEAT*.5,v*.22,"sine",3000)});
 for(const[at,n,len]of tune){note(c,out,t+at*BEAT,hz(n),len*BEAT,.075,"sine",2600);note(c,out,t+at*BEAT,hz(n)*2,len*BEAT*.4,.014,"sine",4000)}}
// Needle noise: a faint hiss and a few clicks
function crackle(c,out){const n=c.sampleRate*4,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*.0035;for(let k=0;k<22;k++){const a=Math.floor(Math.random()*(n-60)),v=.03+Math.random()*.06;for(let i=0;i<50;i++)d[a+i]+=(Math.random()*2-1)*v*Math.exp(-i/9)}const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(out);return s}
let c=null,out=null,hiss=null,timer=0,next=0,i=0,on=false;
function more(){while(next<c.currentTime+1.2){bar(c,out,next,i++);next+=BAR}}
function play(){try{c??=new(window.AudioContext||window.webkitAudioContext)()}catch{return false}c.resume();out=c.createGain();out.gain.setValueAtTime(0,c.currentTime);out.gain.linearRampToValueAtTime(.8,c.currentTime+.6);out.connect(c.destination);hiss=crackle(c,out);hiss.start();next=c.currentTime+.7;i=0;more();timer=setInterval(more,300);return on=true}
function stop(){on=false;clearInterval(timer);if(!c)return;const g=out,h=hiss;g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(0,c.currentTime,.12);setTimeout(()=>{h.stop();g.disconnect();if(!on)c.suspend()},700)}
document.addEventListener("visibilitychange",()=>{if(c&&on)document.hidden?c.suspend():c.resume()});
return{play,stop,get on(){return on},bar,crackle,BAR}})();
