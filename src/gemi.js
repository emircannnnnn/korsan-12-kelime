import * as THREE from 'three';
import {Parca,M} from './parca.js';
const K=(x,y,z)=>new THREE.BoxGeometry(x,y,z), S=(r,h,n=10,r2=r)=>new THREE.CylinderGeometry(r,r2,h,n), PI=Math.PI;
function loft(ist){const p=[];const h=ist.map(([z,r])=>[...r.map(([x,y])=>[x,y,z]),...r.slice().reverse().map(([x,y])=>[-x,y,z])]);const n=h[0].length;
 for(let i=0;i<h.length-1;i++)for(let k=0;k<n;k++){const a=h[i][k],b=h[i][(k+1)%n],c=h[i+1][k],d=h[i+1][(k+1)%n];p.push(...a,...b,...c,...b,...d,...c);}
 for(const [r,t] of [[h[0],1],[h[h.length-1],0]])for(let k=1;k<n-1;k++)t?p.push(...r[0],...r[k+1],...r[k]):p.push(...r[0],...r[k],...r[k+1]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;}
function cubuk(P,a,b,r,renk,mat){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);const m=new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()),new THREE.Vector3(1,1,1));P.ekle(S(r,d.length(),6),m,renk,mat);}
// yelken: z0'da asılı, öne (-z) şişer
function yelken(wu,wa,y0,y1,z,sis){const g=new THREE.PlaneGeometry(1,1,14,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)*2,v=p.getY(i)+.5;const w=(wa+(wu-wa)*v)/2;p.setXYZ(i,u*w*(1-.05*Math.sin(v*PI)),y0+(y1-y0)*v+.55*(1-u*u)*(1-v)*.9,z-sis*Math.sin((v*.86+.07)*PI)*(1-.55*u*u));}g.computeVertexNormals();return g;}
export function gemiYap(yel,sus,govde='#4a2a16'){const P=new Parca(),T=[.8,0,0,1],KO=[.85,0,0,1],AL=[.35,0,0,4],W='#2b1a0f',Y=[.9,0,0,8],YK=[.9,1,0,8],IP='#1a1410';
 const r=(w,k,d)=>[[.02,k],[w*.55,k+.35],[w*.93,k+1.4],[w*1.02,k+(d-k)*.62],[w*.86,d]];
 P.ekle(loft([[7.6,r(2.15,.5,6.0)],[6.9,r(2.35,-.8,5.9)],[4.1,r(2.6,-1.4,5.1)],[4.0,r(2.62,-1.4,3.7)],[0,r(2.75,-1.6,3.1)],[-4,r(2.45,-1.5,3.3)],[-4.1,r(2.42,-1.5,4.1)],[-6.4,r(1.35,-1.1,4.5)],[-8.2,r(.18,.7,4.9)]]),null,govde,T,.6);
 // kuşaklar ve korkuluk
 for(const s of [1,-1]){for(const [y,rk,h] of [[2.15,sus,.16],[1.35,W,.14]])for(const [a,b,wa,wb] of [[7.5,4,2.28,2.68],[4,0,2.68,2.82],[0,-4,2.82,2.52],[-4,-6.4,2.52,1.42],[-6.4,-8,1.42,.32]])cubuk(P,[s*wa,y,a],[s*wb,y+(b<-5?.5:0),b],h/1.6,rk,rk==sus?AL:KO);
  cubuk(P,[s*2.0,6.75,7.6],[s*2.25,6.0,4.1],.09,sus,AL);cubuk(P,[s*2.3,4.0,4.0],[s*2.12,4.0,-4.1],.09,W,KO);cubuk(P,[s*2.08,4.9,-4.1],[s*.2,5.6,-8.2],.09,sus,AL);
  for(let i=0;i<7;i++)P.ekle(K(.09,.8,.09),M(s*(2.03+i*.035),6.3-i*.11,7.5-i*.55),W,KO);for(let i=0;i<9;i++)P.ekle(K(.09,.7,.09),M(s*2.22,3.65,3.6-i*.9),W,KO);
  for(const z of [2.7,1.0,-.7,-2.4]){P.ekle(K(.12,.62,.70),M(s*2.80,2.65,z),'#120c08',KO);P.ekle(S(.15,1.1,12,.19),M(s*3.0,2.62,z,0,0,PI/2),'#1c1d20',[.4,0,0,4]);}}
 // kıç: pencereler, altın süs, fenerler
 P.ekle(K(3.9,.20,.30),M(0,4.62,7.72),sus,AL);P.ekle(K(3.7,.20,.30),M(0,2.72,7.70),sus,AL);P.ekle(K(3.6,.22,.34),M(0,6.05,7.70),sus,AL);P.ekle(K(3.3,.62,.12),M(0,2.28,7.70),W,KO);
 for(const [y,h,n,g] of [[3.65,1.25,5,.62],[5.35,.86,4,.66]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(g+.10);P.ekle(K(g-.10,h,.06),M(x,y,7.70),'#ffb545',[.3,0,1.15,0]);P.ekle(K(.05,h,.10),M(x,y,7.72),W,KO);for(const q of [-.18,.18])P.ekle(K(g-.08,.04,.10),M(x,y+q*h*1.1,7.72),W,KO);for(const s of [1,-1])P.ekle(K(.09,h+.14,.16),M(x+s*(g/2),y,7.72),sus,AL);}
 for(const s of [1,-1]){P.ekle(S(.17,3.9,10,.12),M(s*2.02,4.3,7.70),sus,AL);P.ekle(new THREE.SphereGeometry(.24,12,8),M(s*2.02,6.35,7.70),sus,AL);}
 P.ekle(K(.16,3.4,.9),M(0,.1,7.95),W,KO);
 for(const x of [-1.5,0,1.5]){const y=x?7.0:7.45;cubuk(P,[x,6.1,7.65],[x,y-.32,7.95],.05,sus,AL);P.ekle(S(.20,.50,6,.14),M(x,y,7.95),'#ffc05a',[.3,0,1.9,0]);P.ekle(new THREE.ConeGeometry(.29,.26,6),M(x,y+.38,7.95),sus,AL);P.ekle(S(.17,.08,6),M(x,y-.29,7.95),sus,AL);for(let i=0;i<6;i++)P.ekle(K(.03,.52,.03),M(x+Math.cos(i*PI/3)*.20,y,7.95+Math.sin(i*PI/3)*.20),W,KO);}
 // direkler
 const D=[[1.4,17.2,[[7.8,8.8,6.2,11.6,1.5,1],[6.0,7.4,12.0,15.7,1.1,0]]],[-4.6,15.2,[[7.2,8.0,5.6,10.2,1.3,0],[5.4,6.8,10.6,13.8,1.0,0]]]];
 for(const [z,h,ys] of D){P.ekle(S(.13,h-2.5,10,.26),M(0,2.5+(h-2.5)/2,z),W,KO);for(const [wu,wa,y0,y1,si,am] of ys){P.ekle(S(.11,wu+.9,8),M(0,y1+.05,z-.22,0,0,PI/2),W,KO);P.ekle(yelken(wu,wa,y0,y1,z-.32,si),null,yel,am?YK:Y);for(const s of [1,-1])cubuk(P,[s*wa/2,y0,z-.35],[s*2.3,3.9,z+1.6],.025,IP,KO);}
  const t=ys[0][3]+.15;P.ekle(S(.62,.55,12,.46),M(0,t+.25,z),W,KO);
  for(const s of [1,-1])for(let i=0;i<4;i++)cubuk(P,[s*.25,t,z+.1],[s*2.5,3.4,z+.3+i*.62],.022,IP,KO);
  for(const s of [1,-1])for(let j=1;j<9;j++){const q=j/9;const y=3.4+(t-3.4)*q,x=2.5+(.25-2.5)*q;cubuk(P,[s*x,y,z+.3-.2*q],[s*x,y,z+.3+1.86*(1-q)],.016,IP,KO);}}
 cubuk(P,[0,4.6,-7.6],[0,7.0,-12.2],.14,W,KO);cubuk(P,[0,14.6,-4.6],[0,7.0,-12.1],.025,IP,KO);cubuk(P,[0,16.8,1.4],[0,7.4,7.5],.025,IP,KO);cubuk(P,[0,16.8,1.4],[0,14.8,-4.6],.025,IP,KO);
 const fl=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,10.0,-5.2, 0,6.2,-6.6, 0,7.1,-11.8],3));fl.computeVertexNormals();P.ekle(fl,null,yel,Y);
 // bayrak (rüzgârda dalgalanır: tip 9)
 const b=new THREE.PlaneGeometry(2.6,1.5,16,4);b.translate(1.3,0,0);P.ekle(b,M(0,17.0,1.4),'#0d0d10',[.9,1,0,9]);
 return P.bitir();}
export function palmiye(){const P=new Parca();let x=0,y=0;for(let i=0;i<7;i++){const nx=x+.10+i*.05,ny=y+.95;cubuk(P,[x,y,0],[nx,ny,0],.17-.012*i,'#5a4128',[.95,0,0,0]);x=nx;y=ny;}
 for(let i=0;i<10;i++){const a=i/10*PI*2+.2,v=[],L=2.7+.5*Math.sin(i*5),N=7;const pt=(k,s)=>{const q=k/N,r=L*q,yy=y+.75*Math.sin(q*2.4)-1.7*q*q,w=.40*Math.sin(Math.min(q*1.15+.12,1)*PI)*s;return [x+Math.cos(a)*r-Math.sin(a)*w,yy-Math.abs(w)*.35,Math.sin(a)*r+Math.cos(a)*w];};
  for(let k=0;k<N;k++)for(const s of [1,-1])v.push(...pt(k,0),...pt(k+1,0),...pt(k+.55,s),...pt(k,0),...pt(k+.55,s),...pt(k,s*.5));const g=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();P.ekle(g,null,['#27481f','#2f5423','#1f3d1c'][i%3],[.8,0,0,5]);}
 return P.bitir();}
