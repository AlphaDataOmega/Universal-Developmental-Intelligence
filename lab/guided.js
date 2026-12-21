const $=id=>document.getElementById(id);
let phase=0,seed=42,data=null,example=null,trial=null,choices=[],guess=null,control=false;
const n=16,options=['A','B','C'];const mod=i=>(i+n)%n;
function pick(){data=UDI.run({n,seed,mode:control?'random':'structured'});let tr=data.train.filter(e=>e.j===0);example=tr.find(e=>e.i>0)||tr[0];trial=data.results.relational.test.items.find(e=>e.j===0&&e.i!==example.i&&e.i!==example.target&&e.target!==e.i)||data.results.relational.test.items.find(e=>e.j===0);let distract=[mod(trial.target+3),mod(trial.target-3),mod(trial.target+6),mod(trial.target-6)].filter(i=>i!==trial.i&&i!==trial.target);choices=[distract[0],distract[1]];choices.splice(seed%3,0,trial.target);guess=null}
function draw(){const c=$('clock'),g=c.getContext('2d'),cx=340,cy=230,r=168;g.clearRect(0,0,c.width,c.height);g.lineWidth=1;g.strokeStyle='#333';for(let f of [.3,.6,1]){g.beginPath();g.arc(cx,cy,r*f,0,Math.PI*2);g.stroke()}const pos=i=>{let a=i*2*Math.PI/n-Math.PI/2;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
for(let i=0;i<n;i++){let [x,y]=pos(i);g.fillStyle='#696969';g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill()}
function mark(i,color,radius,ring=false){let [x,y]=pos(i);g.strokeStyle=color;g.fillStyle=color;g.lineWidth=3;g.beginPath();g.arc(x,y,radius,0,Math.PI*2);ring?g.stroke():g.fill()}
function line(a,b){let [x,y]=pos(a),[u,v]=pos(b);g.strokeStyle='#dedede';g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();g.setLineDash([])}
function lbl(i,s){let [x,y]=pos(i);let a=i*2*Math.PI/n-Math.PI/2;g.fillStyle='white';g.font='600 21px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x+Math.cos(a)*39,y+Math.sin(a)*39)}
function center(s,t){g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ededed';g.font='650 24px system-ui';g.fillText(s,cx,cy-9);g.fillStyle='#a1a1a1';g.font='15px system-ui';g.fillText(t,cx,cy+24)}
if(phase===0){mark(0,'#fff',11);mark(1,'#aaa',9,true);line(0,1);center('Experience','Something happens.')}
else if(phase===1){mark(example.i,'#fff',11);mark(example.target,'#aaa',11,true);line(example.i,example.target);center('An example','It learns from 16 pairs.')}
else {mark(trial.i,'#fff',11);for(let [j,i] of choices.entries()){mark(i,'#ddd',guess===i?13:9,true);lbl(i,options[j])}if(phase===2){center('Where next?','Pick A, B or C.')}else{line(trial.i,trial.pred);mark(trial.pred,'#fff',10);mark(trial.target,'#fff',16,true);center(trial.ok?'It got it.':'It missed.','Prediction vs. hidden answer.')}}}
function update(){const titles=['A little move.','Look at the example.','Now it’s your turn.','The machine makes a guess.'];const labels=['Ready to learn','Learning','Your prediction','Result'];$('stageLabel').textContent=labels[phase];$('stageTitle').textContent=titles[phase];document.querySelectorAll('.step i').forEach((e,i)=>e.classList.toggle('on',i<=Math.min(2,Math.max(0,phase-1))));let copy='',btn='',status='';
if(phase===0){copy='Show the machine examples of how a dot moves. Then give it a new starting point.';btn='<button class="action" id="teach">Teach it</button>'}
if(phase===1){copy=control?'The answers are shuffled. The machine sees 16 examples, but there is no consistent rule.':'The machine learns from 16 examples of three different moves. Here is one move. Can you spot the pattern?';btn='<button class="action" id="challenge">Test it</button>'}
if(phase===2){copy='The solid dot is a new starting point for the same move. Where do you think it will land?';btn=choices.map((i,j)=>'<button class="choice '+(guess===i?'selected':'')+'" data-choice="'+i+'">'+options[j]+'</button>').join('')+'<button class="action" id="reveal" '+(guess===null?'disabled':'')+'>Reveal</button>'}
if(phase===3){let hits=data.results.relational.test.hits,total=data.test.length;copy=trial.ok?'It predicted the hidden answer. It learned the move, not just this example.':'Its guess was different from the hidden answer.';status=(guess===trial.target?'You got it! ':'Your guess was different. ')+hits+' of '+total+' hidden combinations correct.';btn='<button class="action" id="again">Try another</button><button id="break">'+(control?'Restore the pattern':'Break the pattern')+'</button>'}
$('stageCopy').textContent=copy;$('stageActions').innerHTML=btn;$('outcome').textContent=status;draw();
if($('teach'))$('teach').onclick=()=>{pick();phase=1;update()};
if($('challenge'))$('challenge').onclick=()=>{phase=2;update()};
document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{guess=+b.dataset.choice;update();$('reveal').focus()});
if($('reveal'))$('reveal').onclick=()=>{phase=3;update()};
if($('again'))$('again').onclick=()=>{seed++;pick();phase=1;update()};if($('break'))$('break').onclick=()=>{control=!control;seed++;pick();phase=1;update()}}
$('start').onclick=()=>{$('play').scrollIntoView({behavior:'smooth',block:'center'});if(phase===0){pick();phase=1;update()}else $('stageActions').querySelector('button').focus()};update();
