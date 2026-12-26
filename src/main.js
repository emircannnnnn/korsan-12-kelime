// Arayüz: videodaki sahnenin aynısı, adımlar elle açılıp kapanır.
import './ana.js';
import Z from '../zaman.json';
const KEL=['Başlangıç (gelen bu)','Gerstner Waves','Buoyancy','PBR Materials','Cloth Simulation','GPU Instancing','Soft Shadows','Volumetric Clouds','GPU Particles','Emissive Bloom','Fractal Lightning','Voronoi Fracture','Inverse Kinematics'];
const $=i=>document.getElementById(i), KAL=[['hızlı',2],['güzel',6],['video',12]];
const ist=new URLSearchParams(location.search);
let D=Math.min(12,Math.max(0,+(ist.get('adim')??0)||0)),t=+(ist.get('t')??8)||0,calis=!ist.has('t'),once=false,film=false,ilk=ist.has('t'),k=0,son=0,kirli=true;
const ekran=window.kur(540,960);
KEL.forEach((s,i)=>{const l=document.createElement('li'),b=document.createElement('button');b.textContent=(i?i+'. ':'')+s;b.onclick=()=>sec(i);l.append(b);$('liste').append(l);});
// Her adım videodaki kendi anından başlar ve 5 saniyelik bölümünü tekrarlar
const BAS=()=>D?Z.adim[D-1]:Z.gelen;
function sec(i){D=Math.min(12,Math.max(0,i));film=false;if(!ilk)t=BAS();ilk=false;kirli=true;[...$('liste').children].forEach((l,j)=>{l.className=j===D?'acik son':j<D?'acik':'';});}
sec(D);
$('dur').onclick=()=>{calis=!calis;$('dur').textContent=calis?'Durdur':'Oynat';};
$('film').onclick=()=>{film=true;t=0;calis=true;$('dur').textContent='Durdur';};
$('kalite').onclick=()=>{k=(k+1)%3;$('kalite').textContent='Kalite: '+KAL[k][0];kirli=true;};
const bas=v=>()=>{once=v;kirli=true;};$('once').onpointerdown=bas(true);$('once').onpointerup=$('once').onpointerleave=bas(false);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')sec(D+1);if(e.key==='ArrowLeft')sec(D-1);});
let n=0,t0=performance.now();
function dongu(z){const dt=Math.min((z-son)/1000,.1);son=z;if(calis){t+=dt;if(film){if(t>=Z.sure)t=0;}else if(t>BAS()+5)t=BAS();}
 if(calis||kirli){window.kare(t,film?{alt:KAL[k][1],cta:false}:{D:once?Math.max(0,D-1):D,alt:KAL[k][1],yazi:false});kirli=false;n++;}
 if(z-t0>1000){$('durum').textContent=`${n} kare/sn · ${String(ekran).replace(/^ANGLE \(|, Direct3D.*$/g,'').slice(0,60)}`;n=0;t0=z;}
 requestAnimationFrame(dongu);}
requestAnimationFrame(dongu);
