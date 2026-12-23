// Muestra de la portada: la misma curva que usa la app.
{
const ABC='abcdefghijklmnñopqrstuvwxyz',PALABRAS=['playa','señal','verde','noche','sueño','barco','fuego'];
const NIVEL=[[100,'#0f9d58'],[90,'#8cc21a'],[80,'#f2c500'],[65,'#f5820d'],[0,'#dc2f1f']];
const W=360,H=210,MX=20,MY=22,$=(i)=>document.getElementById(i);
const limpia=(t)=>[...t.toLowerCase().normalize('NFC').replace(/[áéíóúü]/g,(c)=>'aeiouu'['áéíóúü'.indexOf(c)])].filter((c)=>ABC.includes(c)).join('').slice(0,5);
const alturas=(p)=>[...p].map((c)=>ABC.indexOf(c)+1);
function curva(v){
  const X=v.map((_,i)=>MX+i*(W-2*MX)/4),Y=v.map((n)=>H-MY-(n-1)*(H-2*MY)/26),dx=(W-2*MX)/4;
  const m=Y.slice(1).map((y,i)=>(y-Y[i])/dx),t=Y.map((_,i)=>i===0?m[0]??0:i===Y.length-1?m[i-1]:m[i-1]*m[i]<=0?0:2*m[i-1]*m[i]/(m[i-1]+m[i]));
  let d=`M${X[0]},${Y[0]}`;
  for(let i=1;i<X.length;i++)d+=`C${X[i-1]+dx/3},${Y[i-1]+t[i-1]*dx/3} ${X[i]-dx/3},${Y[i]-t[i]*dx/3} ${X[i]},${Y[i]}`;
  return{d,X,Y};
}
let n=0;
function oculta(){const c=curva(alturas(PALABRAS[n]));$('oculta').setAttribute('d',c.d);$('area').setAttribute('d',`${c.d}L${W-MX} ${H}L${MX} ${H}Z`)}
function pinta(){
  const p=limpia($('palabra').value),gris='var(--relleno)';
  const c=p?curva(alturas(p)):null;
  $('tuya').setAttribute('d',p.length>1?c.d:'');
  $('puntos').innerHTML=c?c.X.map((x,i)=>`<circle cx="${x}" cy="${c.Y[i]}" r="5"/>`).join(''):'';
  $('muestra').style.background=gris;
  if(p.length<5){$('dice').textContent='Prueba con cinco letras. La A va abajo y la Z arriba.';return}
  const a=alturas(p),b=alturas(PALABRAS[n]),x=Math.round(100*(1-a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/130));
  const pct=p===PALABRAS[n]?100:Math.min(x,99);
  $('muestra').style.background=NIVEL.find((l)=>pct>=l[0])[1];
  $('dice').textContent=pct===100?`¡Encontrada! Era ${p.toUpperCase()}.`:`${pct} % de parecido. Sigue probando.`;
}
$('palabra').addEventListener('input',pinta);
$('juego').querySelector('form').addEventListener('submit',(e)=>{e.preventDefault();n=(n+1)%PALABRAS.length;$('palabra').value='';oculta();pinta();$('palabra').focus()});
oculta();pinta();
}
