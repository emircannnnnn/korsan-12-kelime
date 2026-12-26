import * as THREE from 'three';
import {Parca,M} from './parca.js';
const K=(x,y,z)=>new THREE.BoxGeometry(x,y,z), S=(r,h,n=10,r2=r)=>new THREE.CylinderGeometry(r,r2,h,n), PI=Math.PI;
function loft(ist){const p=[];const h=ist.map(([z,r])=>[...r.map(([x,y])=>[x,y,z]),...r.slice().reverse().map(([x,y])=>[-x,y,z])]);const n=h[0].length;
 for(let i=0;i<h.length-1;i++)for(let k=0;k<n;k++){const a=h[i][k],b=h[i][(k+1)%n],c=h[i+1][k],d=h[i+1][(k+1)%n];p.push(...a,...b,...c,...b,...d,...c);}
 for(const [r,t] of [[h[0],1],[h[h.length-1],0]])for(let k=1;k<n-1;k++)t?p.push(...r[0],...r[k+1],...r[k]):p.push(...r[0],...r[k],...r[k+1]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;}
function cubuk(P,a,b,r,renk,mat){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);const m=new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()),new THREE.Vector3(1,1,1));P.ekle(S(r,d.length(),6),m,renk,mat);}
// yelken: z0'da asılı, öne (-z) şişer
function yelken(wu,wa,y0,y1,z,sis){const g=new THREE.PlaneGeometry(1,1,18,14),p=g.attributes.position,f=[];for(let i=0;i<p.count;i++){const u=p.getX(i)*2,v=p.getY(i)+.5;const w=(wa+(wu-wa)*v)/2,b=sis*Math.sin((v*.86+.07)*PI)*(1-.55*u*u);f.push(b);p.setXYZ(i,u*w*(1-.05*Math.sin(v*PI)),y0+(y1-y0)*v+.45*(1-u*u)*(1-v)*.9,z-b);}g.computeVertexNormals();
 const o=g.toNonIndexed(),ix=g.index.array;o.userData.sis=Float32Array.from(ix,i=>f[i]);return o;}
// tur: 3, 2 ya da 1 direkli gemi. Yelkenin şişme payı aMat.x'te durur, 4. adım onu açar.
export function gemiYap(yel,sus,govde='#4a2a16',tur=3){const P=new Parca(),T=[.8,0,0,1],KO=[.85,0,0,1],AL=[.35,0,0,4],W='#2b1a0f',IP='#1a1410';
 const gen=z=>z<-1?2.85*Math.pow(Math.max(1-Math.pow((-1-z)/7.7,2.3),.0004),.72):2.85-.62*Math.pow((z+1)/8.6,2);
 const omur=z=>-1.7+2.7*Math.pow(Math.max(0,(-z-4.4)/4.2),2)+2.1*Math.pow(Math.max(0,(z-5)/2.6),2);
 const guv=(z,k)=>k==2?5.0+.24*(z-4):k==1?3.1+.014*z*z:4.15+.17*(-z-4.3);
 const halka=(z,k)=>{const w=gen(z),a=omur(z),b=guv(z,k),r=[];for(let i=0;i<=11;i++){const q=i/11,x=q<.5?Math.pow(Math.sin(PI/2*q/.5),.62):1-.17*Math.pow((q-.5)/.5,1.5);r.push([Math.max(.02,w*x),a+(b-a)*q]);}return [z,r];};
 const ist=[];for(let z=7.6;z>4.05;z-=.44)ist.push(halka(z,2));ist.push(halka(4.0,2),halka(3.98,1));for(let z=3.4;z>-4.2;z-=.6)ist.push(halka(z,1));ist.push(halka(-4.3,1),halka(-4.32,0));for(let z=-4.7;z>-8.6;z-=.32)ist.push(halka(z,0));
 P.ekle(loft(ist),null,govde,T,.6);
 const kenar=(z,k,q)=>{const r=halka(z,k)[1],i=Math.min(10,Math.floor(q*11)),f=q*11-i;return [r[i][0]+(r[i+1][0]-r[i][0])*f,r[i][1]+(r[i+1][1]-r[i][1])*f];};
 const kusak=(z0,z1,k,q,kal,rk,m,ek=.03)=>{const n=Math.max(2,Math.round(Math.abs(z0-z1)/.7));for(const s of [1,-1])for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n,A=kenar(a,k,q),B=kenar(b,k,q);cubuk(P,[s*(A[0]+ek),A[1],a],[s*(B[0]+ek),B[1],b],kal,rk,m);}};
 for(const [q,rk,m,c] of [[.52,W,KO,.10],[.70,sus,AL,.07],[.86,W,KO,.08],[1,sus,AL,.08]]){kusak(7.55,4.05,2,q,c,rk,m);kusak(3.95,-4.25,1,q,c,rk,m);kusak(-4.4,-8.3,0,q,c,rk,m);}
 // korkuluk
 const korku=(z0,z1,k,h)=>{const n=Math.round(Math.abs(z0-z1)/.42);for(const s of [1,-1]){let o=null;for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n,A=kenar(z,k,1),u=[s*A[0],A[1]+h,z];P.ekle(K(.07,h,.07),M(s*A[0],A[1]+h/2,z),W,KO);if(o)cubuk(P,o,u,.06,sus,AL);o=u;}}};korku(7.5,4.1,2,.75);korku(3.9,-4.2,1,.60);korku(-4.4,-7.9,0,.55);
 for(const s of [1,-1])for(let i=0;i<6;i++){const z=3.1-i*1.28,A=kenar(z,1,.80);P.ekle(K(.10,.62,.70),M(s*(A[0]+.02),A[1],z),'#0d0907',KO);P.ekle(K(.07,.60,.66),M(s*(A[0]+.10),A[1]+.62,z,0,0,s*.95),'#7a1414',KO);P.ekle(S(.13,1.15,12,.18),M(s*(A[0]+.35),A[1],z,0,0,PI/2),'#1c1d20',[.4,0,0,4]);P.ekle(new THREE.TorusGeometry(.14,.035,6,12),M(s*(A[0]+.90),A[1],z,0,PI/2,0),'#1c1d20',[.4,0,0,4]);}
 // kıç: iki kat pencere, balkon, altın süs, fenerler
 P.ekle(K(4.0,.18,.34),M(0,4.62,7.72),sus,AL);P.ekle(K(3.8,.18,.32),M(0,2.72,7.70),sus,AL);P.ekle(K(3.9,.20,.36),M(0,6.05,7.70),sus,AL);P.ekle(K(3.3,.62,.12),M(0,2.28,7.70),W,KO);P.ekle(K(3.6,.12,.80),M(0,4.50,8.0),W,KO);
 for(let i=0;i<13;i++)P.ekle(S(.045,.48,6,.07),M(-1.74+i*.29,4.80,8.34),sus,AL);P.ekle(K(3.62,.07,.09),M(0,5.06,8.34),sus,AL);
 for(const [y,h,n,g] of [[3.65,1.25,5,.62],[5.42,.86,4,.66]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(g+.10);P.ekle(K(g-.10,h,.06),M(x,y,7.70),'#ffb545',[.3,0,1.15,0]);P.ekle(K(.05,h,.10),M(x,y,7.72),W,KO);for(const q of [-.18,.18])P.ekle(K(g-.08,.04,.10),M(x,y+q*h*1.1,7.72),W,KO);P.ekle(new THREE.TorusGeometry((g-.06)/2,.05,6,12,PI),M(x,y+h/2,7.74),sus,AL);for(const s of [1,-1])P.ekle(K(.09,h+.14,.16),M(x+s*(g/2),y,7.72),sus,AL);}
 for(let i=0;i<=16;i++){const a=PI*i/16,b=PI*(i+1)/16;if(i<16)cubuk(P,[Math.cos(a)*1.95,6.1+Math.sin(a)*.95,7.72],[Math.cos(b)*1.95,6.1+Math.sin(b)*.95,7.72],.09,sus,AL);}const tac=new THREE.CircleGeometry(1.9,20,0,PI);P.ekle(tac,M(0,6.1,7.70).multiply(new THREE.Matrix4().makeScale(1,.5,1)),govde,KO);P.ekle(new THREE.SphereGeometry(.26,12,10),M(0,6.52,7.74),'#e8dfc8',[.7,0,0,0]);P.ekle(K(.30,.16,.2),M(0,6.27,7.78),'#e8dfc8',[.7,0,0,0]);for(const s of [1,-1])P.ekle(new THREE.SphereGeometry(.07,8,6),M(s*.10,6.53,7.97),'#0a0a0a',[.7,0,0,0]);
 for(const s of [1,-1]){P.ekle(S(.17,3.9,10,.12),M(s*2.06,4.3,7.70),sus,AL);P.ekle(new THREE.SphereGeometry(.24,12,8),M(s*2.06,6.35,7.70),sus,AL);for(let i=0;i<3;i++){const z=7.0-i*.75,A=kenar(z,2,.74);P.ekle(K(.08,.75,.46),M(s*(A[0]+.03),A[1],z),'#ffb545',[.3,0,1.15,0]);P.ekle(K(.12,.08,.62),M(s*(A[0]+.04),A[1]+.44,z),sus,AL);P.ekle(K(.12,.08,.62),M(s*(A[0]+.04),A[1]-.44,z),sus,AL);}}
 P.ekle(K(.16,3.4,.9),M(0,.1,7.95),W,KO);
 for(const x of [-1.6,0,1.6]){const y=x?7.35:7.95;cubuk(P,[x,6.4,7.65],[x,y-.32,8.0],.05,sus,AL);P.ekle(S(.22,.54,6,.15),M(x,y,8.0),'#ffc05a',[.3,0,1.9,0]);P.ekle(new THREE.ConeGeometry(.31,.28,6),M(x,y+.41,8.0),sus,AL);P.ekle(S(.18,.08,6),M(x,y-.31,8.0),sus,AL);for(let i=0;i<6;i++)P.ekle(K(.03,.56,.03),M(x+Math.cos(i*PI/3)*.21,y,8.0+Math.sin(i*PI/3)*.21),W,KO);}
 // güverte: fıçı, sandık, ızgara, dümen
 for(let i=0;i<4;i++)P.ekle(S(.24,.6,10),M(-1.5+i*.55,3.5,2.9-(i%2)*.4),'#5a3a20',KO);P.ekle(K(1.6,.12,1.9),M(0,3.2,-1.6),W,KO);P.ekle(new THREE.TorusGeometry(.42,.05,6,16),M(0,6.0,4.7),sus,AL);
 const N0=P.g.length; // buradan sonrası direk, yelken, halat (4. adım)
 // direk ve yelkenler: [z, boy, [üst en, alt en, y0, y1, şişme, amblem]]
 const D=tur==3?[[4.7,13.6,[[5.2,6.0,8.2,11.6,.95,0]]],[.6,20.2,[[7.4,8.8,5.8,10.2,1.5,0],[6.4,7.6,10.6,14.9,1.35,1],[4.4,6.0,15.3,18.2,.8,0]]],[-4.9,18.0,[[7.2,8.2,5.9,9.9,1.35,0],[6.0,7.2,10.3,13.9,1.15,0],[4.0,5.6,14.3,16.7,.7,0]]]]
  :tur==2?[[2.4,17.4,[[7.6,8.8,6.0,11.2,1.5,1],[5.6,7.2,11.6,15.6,1.05,0]]],[-4.4,15.4,[[7.0,7.9,5.8,10.0,1.25,0],[5.0,6.6,10.4,13.8,.95,0]]]]:[[.4,17.0,[[8.4,9.4,5.8,13.6,1.9,1]]]];
 for(const [z,h,ys] of D){P.ekle(S(.12,h-2.5,10,.27),M(0,2.5+(h-2.5)/2,z),W,KO);for(let i=0;i<5;i++)P.ekle(S(.26-.02*i,.10,10),M(0,4.4+i*1.4,z),IP,KO);
  for(const [wu,wa,y0,y1,si,am] of ys){P.ekle(S(.07,wu/2+.5,8,.12),M(wu/4+.2,y1+.05,z-.22,0,0,-PI/2),W,KO);P.ekle(S(.07,wu/2+.5,8,.12),M(-wu/4-.2,y1+.05,z-.22,0,0,PI/2),W,KO);const yg=yelken(wu,wa,y0,y1,z-.32,si);P.ekle(yg,null,yel,[.9,am,0,8]);const at=P.g[P.g.length-1].attributes.aMat;yg.userData.sis.forEach((b,i)=>at.setX(i,b));
   for(let i=0;i<9;i++)P.ekle(new THREE.TorusGeometry(.10,.022,4,8),M(-wu/2+.3+i*(wu-.6)/8,y1+.02,z-.26,0,PI/2,0),IP,KO);for(const s of [1,-1]){cubuk(P,[s*wa/2,y0,z-.35],[s*2.3,3.9,z+1.6],.022,IP,KO);cubuk(P,[s*(wu/2+.3),y1+.05,z-.2],[0,Math.min(h-.3,y1+2.6),z],.018,IP,KO);}}
  const t=ys[0][3]+.15;P.ekle(S(.66,.05,14),M(0,t+.02,z),W,KO);P.ekle(new THREE.CylinderGeometry(.68,.56,.55,14,1,true),M(0,t+.30,z),W,KO);
  const B=kenar(Math.max(-7,z+.9),z>4?2:z>-4.3?1:0,1);for(const s of [1,-1]){for(let i=0;i<5;i++)cubuk(P,[s*.25,t,z+.1],[s*(B[0]+.1),B[1],z-.3+i*.6],.022,IP,KO);for(let j=1;j<14;j++){const q=j/14,y=B[1]+(t-B[1])*q,x=B[0]+.1+(.25-B[0]-.1)*q;cubuk(P,[s*x,y,z-.3+.4*q],[s*x,y,z-.3+2.4*(1-q)+.1*q],.014,IP,KO);}}}
 const o=D[D.length-1],Ho=o[1],zo=o[0];cubuk(P,[0,4.9,-7.4],[0,8.0,-13.0],.15,W,KO);cubuk(P,[0,Ho-.6,zo],[0,7.9,-12.9],.022,IP,KO);cubuk(P,[0,Ho*.7,zo],[0,6.6,-10.6],.022,IP,KO);for(let i=0;i<D.length-1;i++)cubuk(P,[0,D[i][1]-.5,D[i][0]],[0,D[i+1][1]-.9,D[i+1][0]],.022,IP,KO);cubuk(P,[0,D[0][1]-.5,D[0][0]],[0,7.0,7.6],.022,IP,KO);
 for(const [a,b,c] of [[Ho*.66,-.6,-12.3],[Ho*.52,-.4,-10.4]]){const fl=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,a,zo+b, 0,6.4,zo-1.6, .5,7.6,c],3));fl.computeVertexNormals();P.ekle(fl,null,yel,[0,0,0,8]);}
 const ana=D.reduce((a,b)=>b[1]>a[1]?b:a),b=new THREE.PlaneGeometry(2.8,1.6,16,4);b.translate(1.4,0,0);P.ekle(b,M(0,ana[1]-.85,ana[0]),'#0d0d10',[.9,1,0,9]);
 const A=new Parca(),B=new Parca();A.g=P.g.slice(0,N0);B.g=P.g.slice(N0);return [A.bitir(),B.bitir()];}
// Voronoi kırılması: her üçgen en yakın çekirdeğe bağlanır, parça merkezi köşe verisi olur
export function kir(g,n=90){const p=g.attributes.position,c=[];const r=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x);};for(let i=0;i<n;i++){const k=Math.floor(r(i)*p.count/3)*3;c.push([p.getX(k),p.getY(k),p.getZ(k),r(i+.5)]);}
 const a=new Float32Array(p.count*4);for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;let e=0,m=1e9;for(let k=0;k<n;k++){const q=(c[k][0]-x)**2+(c[k][1]-y)**2+(c[k][2]-z)**2;if(q<m){m=q;e=k;}}for(let k=0;k<3;k++)a.set(c[e],(i+k)*4);}
 g.setAttribute('aHuc',new THREE.BufferAttribute(a,4));return g;}
export function agac(){const P=new Parca();cubuk(P,[0,0,0],[.15,2.4,0],.16,'#4a3522',[.95,0,0,0]);for(let i=0;i<5;i++){const g=new THREE.IcosahedronGeometry(1.15+.35*Math.sin(i*4.1),1),p=g.attributes.position;for(let k=0;k<p.count;k++){const q=.82+.36*Math.abs(Math.sin(p.getX(k)*7+p.getY(k)*11+p.getZ(k)*5+i));p.setXYZ(k,p.getX(k)*q,p.getY(k)*q*.8,p.getZ(k)*q);}g.computeVertexNormals();P.ekle(g,M(Math.cos(i*2.4)*.9*(i?1:0),2.7+.55*Math.sin(i*1.9)+(i?0:.8),Math.sin(i*2.4)*.9*(i?1:0)),['#1d3d18','#27501d','#2f5a20','#1a3517','#3a6526'][i],[.9,0,0,5]);}return P.bitir();}
export function palmiye(){const P=new Parca();let x=0,y=0;for(let i=0;i<7;i++){const nx=x+.10+i*.05,ny=y+.95;cubuk(P,[x,y,0],[nx,ny,0],.17-.012*i,'#5a4128',[.95,0,0,0]);x=nx;y=ny;}
 for(let i=0;i<10;i++){const a=i/10*PI*2+.2,v=[],L=2.7+.5*Math.sin(i*5),N=7;const pt=(k,s)=>{const q=k/N,r=L*q,yy=y+.75*Math.sin(q*2.4)-1.7*q*q,w=.40*Math.sin(Math.min(q*1.15+.12,1)*PI)*s;return [x+Math.cos(a)*r-Math.sin(a)*w,yy-Math.abs(w)*.35,Math.sin(a)*r+Math.cos(a)*w];};
  for(let k=0;k<N;k++)for(const s of [1,-1])v.push(...pt(k,0),...pt(k+1,0),...pt(k+.55,s),...pt(k,0),...pt(k+.55,s),...pt(k,s*.5));const g=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();P.ekle(g,null,['#27481f','#2f5423','#1f3d1c'][i%3],[.8,0,0,5]);}
 return P.bitir();}

// Başlangıçtaki kaba gemi: birkaç kutu ve düz levha. Gövde 3. adımda, yelken 4. adımda yerini gemiYap'a bırakır.
export function kabaGemi(yel,govde,tur=3){const P=new Parca(),Y=new Parca(),T=[.9,0,0,0],r=govde;
 const g=new THREE.BoxGeometry(5.2,4.2,11.5),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<0)p.setX(i,p.getX(i)*.62);g.computeVertexNormals();P.ekle(g,M(0,1.0,1.9),r,T);
 const b=new THREE.CylinderGeometry(3.0,1.9,4.2,3),q=b.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,q.getZ(i)*1.25);b.computeVertexNormals();P.ekle(b,M(0,1.0,-5.3,0,Math.PI,0),r,T);
 P.ekle(K(5.0,2.4,3.4),M(0,4.2,5.9),r,T);for(const x of [-1.2,1.2])P.ekle(K(1.1,1.1,.1),M(x,4.2,7.65),'#ffd21f',T);
 for(const [z,h,w] of tur==3?[[1.2,16,8.6],[-4.6,13.5,7.2]]:tur==2?[[.8,15,8.4],[-4.6,12.5,6.6]]:[[.4,15,8.8]]){Y.ekle(K(.5,h,.5),M(0,3+h/2-1,z),'#7a4a22',T);Y.ekle(K(w,h*.62,.22),M(0,3+h*.52,z-.5),yel,[0,0,0,8]);}
 return [P.bitir(),Y.bitir()];}
