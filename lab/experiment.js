(function(root){
function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fit(rows,dim){let a=Array.from({length:dim},(_,i)=>Array.from({length:dim+2},(_,j)=>i===j?1e-10:0));for(const [x,y] of rows)for(let i=0;i<dim;i++){for(let j=0;j<dim;j++)a[i][j]+=x[i]*x[j];a[i][dim]+=x[i]*y[0];a[i][dim+1]+=x[i]*y[1]}
for(let i=0;i<dim;i++){let k=i;for(let j=i+1;j<dim;j++)if(Math.abs(a[j][i])>Math.abs(a[k][i]))k=j;[a[k],a[i]]=[a[i],a[k]];let d=a[i][i];a[i]=a[i].map(v=>v/d);for(let j=0;j<dim;j++)if(j!==i){let f=a[j][i];a[j]=a[j].map((v,k)=>v-f*a[i][k])}}
return a.map(row=>row.slice(dim))}
function run({n=64,seed=42,mode='structured',noise=0,coverage=1}={}){
const r=rng(seed),coords=Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)]),offsets=[Math.max(1,Math.round(n*5/64)),-Math.max(1,Math.round(n*9/64)),Math.floor(n/2)];
const perms=offsets.map(o=>mode==='random'?shuffle(Array.from({length:n},(_,i)=>i),r):coords.map((_,i)=>(i+o+n)%n));
const assignment=shuffle(coords.map((_,i)=>i%3),r),train=[],test=[];
for(let i=0;i<n;i++)for(let j=0;j<3;j++){let entry={i,j,target:perms[j][i]};((j-assignment[i]+3)%3<coverage?train:test).push(entry)}
const feat=(e,kind)=>{let x=coords[e.i],c=[0,0,0];c[e.j]=1;return kind==='key'?x:kind==='additive'?[...x,...c,1]:c.flatMap(v=>x.map(w=>w*v))};
const predict=(x,w)=>[0,1].map(j=>x.reduce((s,v,i)=>s+v*w[i][j],0));
const closest=p=>coords.reduce((best,v,i)=>p[0]*v[0]+p[1]*v[1]>p[0]*coords[best][0]+p[1]*coords[best][1]?i:best,0);
const noisy=train.map(e=>coords[e.target].map(v=>v+(r()*2-1)*noise));
const results={};for(const kind of ['key','additive','relational']){let w=fit(train.map((e,i)=>[feat(e,kind),noisy[i]]),kind==='key'?2:6);
const assess=list=>{let hits=0,mse=0,items=list.map(e=>{let p=predict(feat(e,kind),w),pred=closest(p),ok=pred===e.target;hits+=ok; mse+=((p[0]-coords[e.target][0])**2+(p[1]-coords[e.target][1])**2)/2;return {...e,pred,ok,vector:p}});return {hits,total:list.length,accuracy:hits/list.length,mse:mse/list.length,items}};
results[kind]={train:assess(train),test:assess(test),weights:w}}
results.exact={train:{hits:train.length,total:train.length,accuracy:1},test:{hits:0,total:test.length,accuracy:0}};
return {n,seed,mode,noise,coverage,coords,offsets,train,test,results}}
root.UDI={run};if(typeof module!=='undefined')module.exports=root.UDI;
})(typeof window==='undefined'?globalThis:window);
