import * as THREE from 'three';
import {Parca,M} from './parca.js';
import {gemiYap,kabaGemi,palmiye,agac,kir} from './gemi.js';
import * as G from './glsl.js';
import Z from '../zaman.json';
const {sin,cos,tanh,exp,floor,min,max,abs,PI}=Math; const O=G.ORTAK, V3=THREE.Vector3;
const rnd=i=>{let x=sin(i*127.1+11.7)*43758.5453;return x-floor(x);}, sm=(a,b,x)=>{x=min(max((x-a)/(b-a),0),1);return x*x*(3-2*x);};
const N2=(x,y)=>{const i=floor(x),j=floor(y),u=sm(0,1,x-i),v=sm(0,1,y-j),h=(a,b)=>rnd(a*1.37+b*57.31);return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v;};
const FB=(x,y)=>N2(x,y)*.55+N2(x*2.1+5,y*2.1)*.28+N2(x*4.3,y*4.3+9)*.17;
// rota: s metre -> merkez
const cx=s=>20*sin(s/150)+7*sin(s/67+1.3);
const yon=s=>Math.atan2(cx(s+1)-cx(s-1),2);
const yer=(s,u,h=0)=>{const a=yon(s);return new V3(cx(s)+u*cos(a),h,-s+u*sin(a));};
// dalga: glsl.js içindeki dalga() ile aynı
const DAL=[[.55,.16,.25,1,.9],[.34,.27,1.1,-.6,1.25],[.20,.43,-.7,.8,1.7],[.10,.74,2.2,.3,2.3],[.055,1.23,-1.7,-1,3.1]];
let GEN=1;const dalga=(x,z,t)=>{let h=0;for(const [a,k,dx,dz,w] of DAL){const l=Math.hypot(dx,dz);h+=a*sin((x*dx+z*dz)/l*k+w*t);}return h*GEN;};
// yarış
// Sahne 48 saniyelik taslağa göre yazıldı; ZM eski saniyeyi konuşmadaki gerçek saniyeye çevirir
const ESKI=[0,2.6,3.9,6.6,11,13.2,15.6,17.8,20.2,22.8,25.4,27.6,29.8,33.6,38.6,43,45,48],YENI=[0,Z.gelen,Z.yazma,...Z.adim,Z.kiyas,Z.cta,Z.sure];
const ZM=x=>{let i=0;while(i<ESKI.length-2&&x>=ESKI[i+1])i++;return YENI[i]+(x-ESKI[i])/(ESKI[i+1]-ESKI[i])*(YENI[i+1]-YENI[i]);};
const TK=Z.adim[10]+.8, TY=Z.adim[11]+1.05; // rakibin kırıldığı an, krakenin yakaladığı an
const GEC=[ZM(10.8),ZM(20.2),ZM(24.2),TK,TY+.6], YAN=[9.2,-9.4,9.0,-8.2,9.5];
const nitro=t=>1-sm(Z.gelen-.5,Z.gelen,t);
const hiz=t=>15.5+.8*sin(t*.9)+.5*sin(t*2.3)+6*nitro(t)-4.5*sm(TY-1.2,TY,t)*(1-.4*sm(ZM(45),ZM(46),t));
const SS=[60];for(let i=1;i<=7600;i++)SS.push(SS[i-1]+hiz(i*.01)*.01);
const sT=t=>{t=max(t,0)*100;const i=min(floor(t),7598);return SS[i]+(SS[i+1]-SS[i])*(t-i);};
const sig=x=>1/(1+exp(-x));
const fark=(k,t)=>{let n=0;for(let j=0;j<min(k,3);j++)n+=sig((GEC[j]-t)/.9);if(k>2){const te=k==3?TK:TY,D0=x=>{let m=0;for(let j=0;j<3;j++)m+=sig((GEC[j]-x)/.9);return (k==3?20:35)+11.5*m;};return t<te?D0(t):D0(te)-(sT(t)-sT(te))+hiz(te)*.5*(1-exp(-(t-te)/.5));}const x=tanh((GEC[k]-t)/3.);return x*(19+11.5*n)*(x<0?3.9:1);};
const yanR=(k,t)=>YAN[k]+.9*sin(t*.5+k*2.1)+(k%2?-1:1)*min(max(fark(k,t),0)*.03,1.5);
const yanB=t=>{let u=0,w=1e-4;for(let k=0;k<5;k++){const a=exp(-(((t-GEC[k])/2.6)**2));u+=-YAN[k]*.42*a;w+=a;}return u/max(w,1)+.8*sin(t*.55+1);};
const araba=(i,t)=>i==0?[sT(t),yanB(t)]:[sT(t)+fark(i-1,t),yanR(i-1,t)];
const sira=t=>1+GEC.filter(g=>g>t+.25).length;
const SIM=[.45,1.7,...[.5,2.3,2.9].map(x=>x+Z.adim[9]),TK+.1,ZM(37.2),TY+.1,...[41.1,43.2,45.3,46.8].map(ZM)];
const UZUN=Z.adim[9]+.5; // 10. promptun ilk şimşeği çizgi geçene kadar yanar
const simsek=t=>(t>UZUN&&t<UZUN+1.6?.35+.3*(sin(t*41)>.2?1:0):0)+SIM.reduce((a,b)=>a+(t>b?exp(-(t-b)*8)+.7*(t>b+.16?exp(-(t-b-.16)*6):0):0),0);
// toplar: [gemi, an, yan, sıra]
const TOP=[];for(const [b,y] of [[.25,1],[.95,-1],[1.65,1],[Z.adim[9]+2.5,-1],[Z.adim[9]+3.1,-1],[TK-.12,-1],[ZM(45.2),1],[ZM(46.6),-1]])for(let i=0;i<4;i++)TOP.push([0,b+i*.07,y,i]);for(const [g,b0] of [[1,8.4],[2,13.4],[2,16.2],[3,20.6],[3,23.0],[4,26.4],[4,29.2],[4,31.4],[5,32.8],[5,35.6]])for(let i=0;i<4;i++)TOP.push([g,ZM(b0)+i*.09,g%2?-1:1,i]);
const SUT=[];TOP.forEach(([g,b,y,i],n)=>{if(g&&i%2==0)SUT.push([b+.55,g%2?-3-rnd(n)*9:3+rnd(n)*9,4+rnd(n+.4)*16]);});
const RENK=[['#b3151b','#d9a02c','#2a1810',3],['#e6dcc4','#8c6a34','#6b4426',2],['#1d4fb8','#cfd3da','#3d2a1d',3],['#e08a1e','#a5a5ad','#5a3a20',1],['#157a4a','#d9b14a','#5a3a20',3],['#6a2fb0','#d9a02c','#40281a',3]];
const KOLN=24;let on=[],kotuSim,kollar=[],simM=[],orman=[];
let R,cv,ctx,hud,W,H,sahne,golS,kamera,isikK,U,arabalar=[],par,parG,yag,kapilar=[],hedef,topla,bl=[],tamS,tamM={},gokMesh,golgeH,kopya;
const rt=(w,h,o={})=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,...o});
const mat=(v,f,u,x={})=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'precision highp float;'+v,fragmentShader:f,uniforms:u,...x});
function tabelaDoku(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,1024);x.fillStyle='#fff';x.strokeStyle='#fff';
 // kurukafa + çapraz kılıç (kendi çizimimiz)
 x.save();x.translate(512,560);for(const s of [1,-1]){x.save();x.rotate(s*.82);x.fillRect(-16,-420,32,640);x.beginPath();x.moveTo(-16,-420);x.quadraticCurveTo(-10,-470,18,-490);x.lineTo(16,-420);x.fill();x.fillRect(-80,215,160,30);x.fillRect(-13,240,26,95);x.beginPath();x.arc(0,345,26,0,7);x.fill();x.restore();}
 x.fillStyle='#000';x.beginPath();x.ellipse(0,-40,262,285,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(0,-95,225,205,0,0,7);x.fill();x.beginPath();x.roundRect(-128,40,256,150,44);x.fill();
 x.fillStyle='#000';for(const s of [1,-1]){x.beginPath();x.ellipse(s*92,-62,62,68,s*.25,0,7);x.fill();}x.beginPath();x.moveTo(0,5);x.lineTo(-28,62);x.lineTo(28,62);x.fill();for(let i=-2;i<=2;i++)x.fillRect(i*46-5,112,10,80);
 x.restore();
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;}
function sahneKur(){
 const U0=U; const ub=(se)=>mat(G.UBER_V,G.UBER_F(O),{...U0,serit:{value:new THREE.Color(se||'#000')}},{side:THREE.DoubleSide}); const um=ub(); const umI=ub(); umI.defines={USE_INSTANCING:1};
 // deniz: rotaya oturan ızgara, dilim dilim
 const us=[];for(let u=-34;u<=34;u+=.85)us.push(u);for(let a=35.5,q=1.6;a<900;a+=q,q*=1.13){us.push(a);us.unshift(-a);}
 const n=us.length,dS=.95,DL=95;for(let c=0;c<20;c++){const p=[],uv=[],ix=[],sN=Math.round(DL/dS)+1;for(let i=0;i<sN;i++)for(const u of us){const s=c*DL+i*dS-60;p.push(cx(s)+u,0,-s);uv.push(u,s);}
  for(let i=0;i<sN-1;i++)for(let k=0;k<n-1;k++){const a=i*n+k;ix.push(a,a+1,a+n,a+1,a+n+1,a+n);}
  const g=new THREE.BufferGeometry(),m=p.length/3;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);const no=new Float32Array(m*3),am=new Float32Array(m*4);for(let i=0;i<m;i++){no[i*3+1]=1;am.set([.9,0,0,2],i*4);}g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setAttribute('aCol',new THREE.BufferAttribute(new Float32Array(m*3),3));g.setAttribute('aMat',new THREE.BufferAttribute(am,4));
  const y=new THREE.Mesh(g,um);y.frustumCulled=false;y.userData.s=[c*DL-60,(c+1)*DL-60];sahne.add(y);}
 // adalar + palmiyeler
 const pal=palmiye(),pl=[];for(let i=0;i<30;i++){const s=70+i*22+rnd(i)*12; if(s>sT(Z.adim[6])+70)continue; const y=i%2?1:-1,OR=s>sT(ZM(15))&&s<sT(ZM(21))+120,R0=OR?40+rnd(i+.2)*8:17+rnd(i+.2)*18,u=y*(R0*1.02+(OR?20:24)+rnd(i+.6)**1.5*(OR?6:60)),H0=R0*(OR?.62+.2*rnd(i+.8):.32+.5*rnd(i+.8)),m0=yer(s,u);const nr=22,na=56,p=[],ix=[];
  const yk=(x,z)=>{const r=Math.hypot(x,z)/R0,a=Math.atan2(z,x),k=1-r*(.86+.30*N2(cos(a)*1.8+i*7,sin(a)*1.8+3));const h=sm(0,.75,k);return -2.2+3.4*sm(-.05,.22,k)+H0*h*h*(.45+.9*FB(x/R0*3+i*5,z/R0*3+9));};
  for(let r=0;r<=nr;r++)for(let a=0;a<na;a++){const q=r/nr*1.25*R0,b=a/na*PI*2,x=cos(b)*q,z=sin(b)*q;p.push(x,yk(x,z),z);}for(let r=0;r<nr;r++)for(let a=0;a<na;a++){const A=r*na+a,B=r*na+(a+1)%na;ix.push(A,B,A+na,B,B+na,A+na);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const am=new Parca().ekle(g,null,'#888',[.95,0,0,7]).bitir();const me=new THREE.Mesh(am,um);me.position.copy(m0);me.frustumCulled=false;me.userData.s=[s-R0,s+R0];sahne.add(me);
  for(let k=0;k<(OR?1500:420);k++){const b=rnd(i*31+k*1.7)*PI*2,q=R0*(.04+.86*Math.sqrt(rnd(i*17+k*2.3+.5))),x=cos(b)*q,z=sin(b)*q,h=yk(x,z);if(h<.8)continue;const sc=(OR?1.15:.8)+rnd(k+i*3.3)*.85;pl.push({s,p:h<2.6||k%7==0,tek:k<9&&h<3,m:new THREE.Matrix4().compose(new V3(m0.x+x,h-.2,m0.z+z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,rnd(k*7+i)*6,0)),new V3(sc,sc,sc))});}}
 const ag=agac(),dag2=(L,geo,ilk)=>{const gp={};for(const q of L)(gp[floor(q.s/110)]??=[]).push(q.m);for(const k in gp){const m=new THREE.InstancedMesh(geo,umI,gp[k].length);gp[k].forEach((x,i)=>m.setMatrixAt(i,x));m.frustumCulled=false;m.userData.s=[k*110-20,k*110+130];m.userData.ilk=ilk;sahne.add(m);}};
 dag2(pl.filter(q=>q.p&&q.tek),pal,0);dag2(pl.filter(q=>q.p&&!q.tek),pal,5);dag2(pl.filter(q=>!q.p),ag,5);
 // sivri kayalar
 const kaya=new THREE.IcosahedronGeometry(1,3),kp=kaya.attributes.position;for(let i=0;i<kp.count;i++){const v=new V3().fromBufferAttribute(kp,i);const k=.6+.75*FB(v.x*1.7+v.z+9,v.y*1.4+v.z*.7+5);kp.setXYZ(i,v.x*k,v.y*k*1.9,v.z*k);}
 for(let i=0;i<28;i++){const s=40+i*24+rnd(i+.4)*15,y=rnd(i+.7)<.5?-1:1,u=y*(31+rnd(i+.9)**2*50),k=1.2+rnd(i+.1)**2*4.5,q=yer(s,u);const m=new THREE.Mesh(new Parca().ekle(kaya,null,'#5a5048',[.85,0,0,6],.5).bitir(),um);m.position.set(q.x,-.5,q.z);m.scale.set(k,k*(1+rnd(i)*.7),k);m.rotation.set(rnd(i)*.3,rnd(i+.3)*6,.2*rnd(i+.5));m.frustumCulled=false;m.userData.s=[s-6,s+6];sahne.add(m);}
 // fenerli geçitler: iki kule + sarkan fenerli halat
 const NR=['#ffa02e','#1fe3ff','#37ff86','#ff3fb4','#ffa02e','#9a5bff'];for(let i=0;i<24;i++){const s=100+i*74,rk=NR[i%6],m0=yer(s,0),P=new Parca(),G0=26,h=31,W='#3a2517',TT=[.9,0,0,1];const o=new THREE.Object3D();o.position.copy(m0);o.rotation.y=-yon(s);
  for(const k of [1,-1]){for(const a of [-.9,.9])for(const b of [-.9,.9])P.ekle(new THREE.CylinderGeometry(.16,.24,h+4,7),M(k*G0+a*.8,h/2-2,b*.8,b*.03,0,-a*.03),W,TT);for(let q=0;q<9;q++){P.ekle(new THREE.BoxGeometry(2.1,.18,.18),M(k*G0,1.5+q*3.3,.85,0,0,q%2?.5:-.5),W,TT);P.ekle(new THREE.BoxGeometry(.18,.18,2.0),M(k*G0+k*-.85,2.8+q*3.3,0),W,TT);}P.ekle(new THREE.BoxGeometry(2.8,.25,2.8),M(k*G0,h-1.2,0),W,TT);P.ekle(new THREE.ConeGeometry(2.3,1.7,4),M(k*G0,h+1.6,0,0,PI/4,0),'#2a1a10',TT);
   for(const y of [5,11,17,23]){P.ekle(new THREE.CylinderGeometry(.30,.22,.75,6),M(k*(G0-1.35),y,.9),rk,[.3,0,1.7,0]);P.ekle(new THREE.ConeGeometry(.42,.35,6),M(k*(G0-1.35),y+.55,.9),'#1b120b',TT);}}
  const hy=x=>h-1.4-2.6*(1-(x/G0)**2);let pr=null;for(let q=0;q<=24;q++){const x=-G0+q*G0/12,v=new V3(x,hy(x),0);if(pr){const e=v.clone().sub(pr),mm=new THREE.Matrix4().compose(v.clone().add(pr).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),e.clone().normalize()),new V3(1,1,1));P.ekle(new THREE.CylinderGeometry(.06,.06,e.length(),5),mm,'#1a120c',TT);}pr=v;if(q%2&&q<24){P.ekle(new THREE.CylinderGeometry(.34,.25,.80,6),M(x,hy(x)-.85,0),rk,[.3,0,1.7,0]);P.ekle(new THREE.ConeGeometry(.46,.36,6),M(x,hy(x)-.30,0),'#1b120b',TT);}}
  const me=new THREE.Mesh(P.bitir(),um);me.userData.s=[s,s];me.frustumCulled=false;o.add(me);sahne.add(o);o.updateMatrixWorld(true);const w=(x,y)=>new V3(x,y,.3).applyMatrix4(o.matrixWorld),cr=new THREE.Color(rk);kapilar.push({s,a:w(-20,h-4),b:w(20,h-4),c:cr},{s,a:w(-24.6,3.5),b:w(-24.6,24),c:cr},{s,a:w(24.6,3.5),b:w(24.6,24),c:cr});}
 // kurukafa adası (varış)
 {const P=new Parca(),kf=new THREE.SphereGeometry(1,40,30),q=kf.attributes.position;for(let i=0;i<q.count;i++){const v=new V3().fromBufferAttribute(q,i);let k=1+.09*(FB(v.x*4+v.z*2+7,v.y*4+v.z)-.5);for(const s of [1,-1]){const e=v.clone().sub(new V3(s*.36,.02,.90)).length();k-=.34*sm(.33,.12,e);}k-=.22*sm(.20,.05,v.clone().sub(new V3(0,-.28,.94)).length());q.setXYZ(i,v.x*k*(v.y<-.25?.80:1),v.y*k,v.z*k);}
  P.ekle(kf,M(0,1.0,0),'#8d8272',[.9,0,0,6],.5);P.ekle(new THREE.BoxGeometry(.95,.50,.7,6,4,4),M(0,.02,.40),'#8d8272',[.9,0,0,6]);for(let i=-3;i<=3;i++)P.ekle(new THREE.BoxGeometry(.045,.36,.05),M(i*.125,.10,.76),'#15110d',[.95,0,0,0]);for(const s of [1,-1])P.ekle(new THREE.SphereGeometry(.12,12,10),M(s*.34,1.02,.66),'#4dff9a',[.3,0,1.2,0]);
  const m=new THREE.Mesh(P.bitir(),um);const S0=sT(Z.sure)+230,a=yer(S0,-52);m.position.set(a.x,2,a.z);m.scale.setScalar(34);m.rotation.y=-yon(S0)+.15;m.frustumCulled=false;m.layers.set(1);sahne.add(m);}
 // kraken kolları: zincir ana.js'te IK ile çözülür, gölgeleyici tüpü zincire giydirir
 const kolG=b=>{const N=60,M0=16,p=[],ix=[],uv=[],yar=v=>(2.1*(1-v)**.8+.10);for(let i=0;i<=N;i++){const v=i/N,r=yar(v);for(let a=0;a<M0;a++){const w=a/M0*PI*2;p.push(cos(w)*r,v,sin(w)*r);uv.push(a/M0,v);}}for(let i=0;i<N;i++)for(let a=0;a<M0;a++){const A=i*M0+a,B=i*M0+(a+1)%M0;ix.push(A,A+M0,B,B,A+M0,B+M0);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const nn=g.attributes.normal;for(let i=0;i<nn.count;i++){const w=(i%M0)/M0*PI*2;nn.setXYZ(i,cos(w),0,sin(w));}
  const P=new Parca().ekle(g,null,'#4a1c33',[.35,b,0,10]);const e=new THREE.SphereGeometry(1,8,6);for(let i=1;i<38;i++)for(const k of [-1,1]){const v=i/40,r=yar(v),c=e.clone(),q=c.attributes.position,m=c.attributes.normal;for(let j=0;j<q.count;j++)q.setXYZ(j,k*r*.40+q.getX(j)*r*.25,v+q.getY(j)*r*.25/38,r*.86+q.getZ(j)*r*.22);P.ekle(c,null,'#d99a86',[.35,b,0,10]);}return P.bitir();};
 const kolEkle=(s,u,b,fz,tut)=>{const kol={value:Array.from({length:KOLN+1},()=>new V3())},m=new THREE.Mesh(kolG(b),mat(G.UBER_V,G.UBER_F(O),{...U,kol},{side:THREE.DoubleSide}));m.frustumCulled=false;m.layers.set(1);sahne.add(m);kollar.push({m,kol:kol.value,s,u,b,fz,tut,yan:u>0?-1:1});};
 {const a=sT(0),b=sT(Z.adim[6]),c=sT(TY)+35; for(const [q,u] of [[52,-27],[74,25],[96,-31],[112,29],[34,33]])kolEkle(a+q,u,1.05+.3*rnd(q),q);for(let i=0;b+30+i*33<sT(Z.sure)+150;i++){const s=b+30+i*33;if(abs(s-c)>16)kolEkle(s,(i%2?1:-1)*(25+rnd(i)*9),1+.45*rnd(i+.3),i*1.7);}for(const [q,u] of [[-4,-25],[26,-27],[44,24],[64,-30],[84,28]])kolEkle(c+q,u,1.1+.35*rnd(q+.2),q);kolEkle(c+7,18,1.15,1,1);kolEkle(c-8,19.5,1.0,2.6,2);}
 // şimşekler: dallanan kırık çizgi
 SIM.forEach((b,n)=>{const P=new Parca();let say=0;const dal=(p,yon,L,r,der)=>{let a=p.clone();const k=Math.round(L/7);for(let i=0;i<k;i++){const q=a.clone().add(yon.clone().multiplyScalar(7)).add(new V3((rnd(say*3.1+n)-.5)*9,(rnd(say*5.3+n)-.5)*3,(rnd(say*7.7+n)-.5)*3));say++;const e=q.clone().sub(a),mm=new THREE.Matrix4().compose(a.clone().add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),e.clone().normalize()),new V3(1,1,1));P.ekle(new THREE.CylinderGeometry(r,r,e.length()+r,5),mm,'#cfe0ff',[.3,0,der?3:7,0]);if(der<2&&rnd(say*2.9+n)>.68)dal(q,new V3((rnd(say+n)-.5)*1.9,-.75,0).normalize(),L*.38*(1-i/k)+14,r*.5,der+1);a=q;}};
  dal(new V3(0,165,0),new V3(0,-1,0),165,.75,0);const m=new THREE.Mesh(P.bitir(),um),q=yer(sT(b)+240,(n%2?1:-1)*(18+rnd(n)*34));m.position.copy(q);m.frustumCulled=false;m.layers.set(1);m.visible=false;sahne.add(m);simM.push([b,m]);});
 {const P=new Parca(),n=[[0,95],[-13,62],[5,58],[-10,22],[4,20],[-8,-6]];for(let i=0;i<5;i++){const a=new V3(...n[i],0),b=new V3(...n[i+1],0),e=b.clone().sub(a);P.ekle(new THREE.BoxGeometry(5.5,e.length()+3,2),new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),e.normalize()),new V3(1,1,1)),'#ffe600',[.9,0,.9,0]);}kotuSim=new THREE.Mesh(P.bitir(),um);kotuSim.position.copy(yer(sT(Z.adim[9])+190,15));kotuSim.frustumCulled=false;kotuSim.layers.set(1);sahne.add(kotuSim);}
 // gemiler: her biri dört parça (gerçek gövde, gerçek donanım, kaba gövde, kaba yelken)
 const KR=['#e01020','#f4f4f4','#1f6bff','#ff9a1a','#12b050','#9a3cff'];RENK.forEach(([a,b,g,tur],i)=>{const o=new THREE.Group(),uP={value:-1},k=tur==1?.72:tur==2?.92:1,ge=gemiYap(a,b,g,tur);if(i==4){kir(ge[0],70);kir(ge[1],60);}
  const mt=i==4?mat(G.UBER_V,G.UBER_F(O),{...U,uPar:uP},{side:THREE.DoubleSide}):um,[kas,don,kaba,kabaY]=[...ge,...kabaGemi(KR[i],i%2?'#a5622c':'#8a4a1c',tur)].map((q,j)=>{const m=new THREE.Mesh(q,j<2?mt:um);m.frustumCulled=false;m.scale.setScalar(k);o.add(m);return m;});sahne.add(o);arabalar.push({o,kas,don,kaba,kabaY,uP,k});});
 gokMesh=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),mat(G.TAM_V,G.GOK_F(O),U0,{depthWrite:false,depthFunc:THREE.LessEqualDepth}));gokMesh.frustumCulled=false;gokMesh.layers.set(1);gokMesh.renderOrder=5;sahne.add(gokMesh);
 // parçacıklar
 const q=[-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0];parG=new THREE.InstancedBufferGeometry();parG.setAttribute('position',new THREE.Float32BufferAttribute(q,3));const PN=2600;for(const [k,s] of [['iP',4],['iC',4],['iK',2]])parG.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(PN*s),s).setUsage(THREE.DynamicDrawUsage));
 const bg={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor};par=new THREE.Mesh(parG,mat(G.PAR_V,G.PAR_F(O),U0,bg));par.frustumCulled=false;par.layers.set(1);par.renderOrder=10;sahne.add(par);
 const yg=new THREE.InstancedBufferGeometry();yg.setAttribute('position',new THREE.Float32BufferAttribute(q,3));const YN=7000,ya=new Float32Array(YN*4);for(let i=0;i<YN*4;i++)ya[i]=rnd(i*.731+2);yg.setAttribute('iR',new THREE.InstancedBufferAttribute(ya,4));yg.instanceCount=YN;yag=new THREE.Mesh(yg,mat(G.YAG_V,G.YAG_F,U0,{...bg,side:THREE.DoubleSide}));yag.frustumCulled=false;yag.layers.set(1);yag.renderOrder=11;sahne.add(yag);
}
function parGuncelle(t,D){ const L=[],k=kamera.position,yg=D>=6; const ileri=new V3(0,0,-1).applyQuaternion(kamera.quaternion);
 const ek=(p,b,r,a,tip,to)=>{const dz=p.clone().sub(k).dot(ileri);if(dz<1.5)return;L.push([dz,p.x,p.y,p.z,b,...r,a*(tip==1?sm(1.5,6,dz):1),tip,to]);};
 for(let c=0;c<6;c++){ if(!arabalar[c].o.visible)continue; const oran=D<3?20:58,om=1.25,i1=floor(t*oran); for(let i=i1;i>i1-om*oran;i--){ const tb=i/oran,y=t-tb;if(y<0||y>om)continue;const r=j=>rnd(i*3.77+c*91.3+j*17.9);const [s,u]=araba(c,tb),yan=i%2?1:-1,arka=r(9)<.35; const p=yer(s+(arka?-7.5:6.2-r(7)*3),u+yan*(arka?r(8)*2:1.6+r(7)*.8)),a=yon(s),v=hiz(tb)*.35*y;
    p.x+=sin(a)*v+yan*cos(a)*y*(2.2+2*r(2));p.z+=-cos(a)*v+yan*sin(a)*y*2;p.y=dalga(p.x,p.z,t)+.1+(arka?1.6:4.2)*(.6+.6*r(4))*y-4.6*y*y*(arka?.5:1);if(p.y<-1.6)continue;const q=y/om;
    if(D<2)continue;if(D<3)ek(p,(.18+.40*r(5))*sm(0,.15,q)*(1-.3*q),[1,1,1],1,0,r(6));else ek(p,.35+q*1.5*(.6+.6*r(5)),[.80,.88,.90],.34*(1-q)*sm(0,.1,q),1,r(6)); }}
 for(const [g,b,y,i] of TOP){const e=t-b;if(e<0||e>1.9||!arabalar[g].o.visible)continue;const m=arabalar[g].o.matrixWorld;const ag=new V3(y*3.6,2.62,2.7-i*1.7).applyMatrix4(m),dis=new V3(y,0.05,0).transformDirection(m);
   if(e<.13)for(let j=0;j<7;j++){const q=j/7;ek(ag.clone().addScaledVector(dis,q*2.4),(.85-.5*q)*(1-e*4),q<.3?[1,.93,.7]:[1,.5,.12],.9,D<3?0:2,j);}
   for(let j=0;j<6;j++){const h0=1.6*(1-exp(-e*3.2)),p=ag.clone().addScaledVector(dis,h0*(1.2+j*.55)+.4);p.y+=e*.75+.3*(rnd(j+b)-.5)*e*2;p.x+=(rnd(j*3+b)-.5)*e;p.z+=(rnd(j*5+b)-.5)*e*1.5;if(D<3)ek(p,(.35+.2*rnd(j))*(1-e/2),[.75,.75,.78],1,0,j);else ek(p,.5+e*1.35,[.46,.44,.44],.42*(1-e/1.9)*sm(0,.08,e),1,j*.13+b%1);} }
 for(const [b,u,d0] of SUT){const e=t-b;if(e<0||e>1.5)continue;const [sg]=[sT(b)];for(let j=0;j<26;j++){const r=q=>rnd(j*7.3+b*3.1+q),p=yer(sg+d0+(r(1)-.5)*1.2,(yanB(b))+u+(r(2)-.5)*1.2);const vy=5+8*r(3);p.y=vy*e-7.5*e*e;p.x+=(r(4)-.5)*3.4*e;p.z+=(r(5)-.5)*3.4*e;if(p.y<-1)continue;if(D<3)ek(p,.22+.3*r(6),[1,1,1],1,0,r(6));else ek(p,.35+e*.9,[.82,.9,.93],.5*(1-e/1.5),1,r(6));}}
 {const e=t-TK;if(D>=11&&e>0&&e<3.2){const o=arabalar[4].o.matrixWorld;for(let j=0;j<150;j++){const r=q=>rnd(j*5.7+q*13.1),y=(j<60?1:0),p=new V3((r(1)-.5)*4,2+r(2)*5,(r(3)-.5)*13).applyMatrix4(o),v=new V3(r(4)-.5,y?r(5)*.8:r(5)*1.6,r(6)-.5).multiplyScalar(y?9:17);p.addScaledVector(v,(1-exp(-e*1.8))/1.8*(y?1:1.4));p.y+=y?e*1.2:-4.9*e*e*.6;if(p.y<-1)continue;if(D<3)ek(p,.4*(1-e/3.3),[1,.6,.1],1,0,r(7));else if(y)ek(p,1.1+e*1.9,e<.5?[.9,.5,.25]:[.16,.16,.17],.55*(1-e/3.2)*sm(0,.05,e),1,r(7));else if(e<1.1)ek(p,(.55+.5*r(8))*(1-e/1.1),[1,.45+.3*r(9),.10],.9,2,j);}}}
 if(D>=12&&t>TY-.6){const o=arabalar[5].o.position,e=t-TY;for(let j=0;j<90;j++){const r=q=>rnd(j*3.3+q*7.1),y=((e*1.1+r(1))%1),p=new V3(o.x+(r(2)-.5)*11,y*(3+6*r(3))-7*y*y,o.z+(r(4)-.5)*17);ek(p,.5+y*1.6,[.8,.9,.93],.42*(1-y)*sm(0,.1,y),1,r(6));}}
 L.sort((a,b)=>b[0]-a[0]); const n=min(L.length,2600),A=parG.attributes; for(let i=0;i<n;i++){const l=L[i];A.iP.array.set(l.slice(1,5),i*4);A.iC.array.set(l.slice(5,9),i*4);A.iK.array.set(l.slice(9,11),i*2);} for(const q in A)if(q!='position')A[q].needsUpdate=true; parG.instanceCount=n; }
// Ters kinematik (FABRIK): kol dibi sabit, ucu hedefe uzanır
const HED=Array.from({length:KOLN+1},()=>new V3());
function kolCoz(t,D,s0){ for(const K of kollar){ const m=K.m; m.visible=K.s>s0-75&&K.s<s0+330; if(!m.visible)continue; const L=38*K.b/KOLN,q=yer(K.s,K.u),a=yon(K.s),x=new V3(cos(a),0,sin(a)),z=new V3(sin(a),0,-cos(a)),J=K.kol; const dip=q.clone();dip.y=-4;
  for(let j=0;j<=KOLN;j++){J[j].copy(dip);J[j].y+=j*L*(D<12?.86:1);} if(D<12){J.forEach((p,j)=>p.addScaledVector(x,j*.10*K.yan));continue;}
  // hedef duruş: gövdeden eğilen, ucu kıvrılan kol
  let p=dip.clone(),ac=.05,bk=sin(t*.8+K.fz)*.5;HED[0].copy(dip);for(let j=1;j<=KOLN;j++){const v=j/KOLN;ac+=(.035+.20*max(0,v-.52)*2.2+.05*sin(t*1.5+K.fz-v*5))*1.05;const yon2=new V3(0,cos(ac),0).addScaledVector(x,sin(ac)*K.yan*cos(bk)).addScaledVector(z,sin(ac)*sin(bk)+.12*sin(t*1.1+K.fz+v*4));p=p.clone().addScaledVector(yon2.normalize(),L);HED[j].copy(p);}
  if(K.tut&&t>TY-1.2){const g=sm(TY-1.2,TY+.5,t),o=arabalar[5].o,bas=9;for(let j=bas;j<=KOLN;j++){const v=(j-bas)/(KOLN-bas),w=(K.tut==1?v*PI*3.3:PI-v*PI*2.8)+.3,r=K.tut==1?3.5-1.6*v:3.9-.6*v,h=K.tut==1?2.2+v*9:1.6+v*1.2;const e=new V3(cos(w)*r,h,(K.tut==1?.6:-3.6)+sin(w)*r).applyMatrix4(o.matrixWorld);HED[j].lerp(e,g);}}
  for(let j=0;j<=KOLN;j++)J[j].copy(HED[j]); for(let n=0;n<7;n++){for(let j=KOLN-1;j>=0;j--){const e=J[j].clone().sub(J[j+1]).setLength(L);J[j].copy(J[j+1]).add(e);}J[0].copy(dip);for(let j=1;j<=KOLN;j++){const e=J[j].clone().sub(J[j-1]).setLength(L);J[j].copy(J[j-1]).add(e);}} } }
function yerlestir(t,D){ GEN=D<1?0:D<7?1.15:1.75; U.adim.value=D; U.gunes.value.set(...(D<5?[.45,.80,-.75]:D<6?[.45,.80,-.75]:D<7?[.62,.27,-.80]:[-.27,.36,-1])).normalize(); U.gen.value=GEN;U.T.value=t;U.sims.value=D>=10?simsek(t):0;
 const s0=sT(t),n=nitro(t); let hy=0; arabalar.forEach((A,i)=>{const [s,u]=araba(i,t),[,u1]=araba(i,t+.1),[,u2]=araba(i,t-.1),du=(u1-u2)/.2;const p=yer(s,u),a=yon(s),f=new V3(sin(a),0,-cos(a)),y=new V3(cos(a),0,sin(a));const h=(q,w)=>dalga(p.x+f.x*q+y.x*w,p.z+f.z*q+y.z*w,t);const on=h(6,0),ar=h(-6,0),sa=h(0,2.6),so=h(0,-2.6);
  A.o.position.set(p.x,(on+ar+sa+so)/4*.9-.15,p.z);if(!i)hy=A.o.position.y;A.o.rotation.set(Math.atan((on-ar)/12)*.9+.02*n*(i?0:1),-a-Math.atan2(du,hiz(t))*.8,Math.atan((sa-so)/5.2)*.55-du*.025+.02*sin(t*.9+i),'YXZ');if(D<2){A.o.position.y=0;A.o.rotation.set(0,-a-Math.atan2(du,hiz(t))*.8,0,'YXZ');}
  if(i==4){const e=D>=11||D<1?t-TK:-1;A.uP.value=e>0?e:-1;for(const q of [A.kas,A.don])q.layers.set(e>0?1:0);} if(i==5&&t>TY){const e=t-TY,g=sm(.1,2.6,e)*(D<12?0:1);A.o.position.y+=9.5*g+.5*sin(e*2.2)*g;A.o.rotation.x+=.30*g+.07*sin(e*1.7)*g;A.o.rotation.z+=.42*g+.08*sin(e*2.3)*g;}
  A.kaba.visible=D<3;A.kabaY.visible=D<4;A.kas.visible=D>=3;A.don.visible=D>=4;A.o.updateMatrixWorld(true);A.o.visible=s>s0-72&&!(i==4&&t>TK+(D<3?0:6)&&(D>=11||D<1));
  U.aP.value[i].set(0,7.2,8.0).applyMatrix4(A.o.matrixWorld);U.aD.value[i].copy(f);if(!A.o.visible||(i==4&&t>TK&&D>=11))U.aP.value[i].y=-500;});
 let pt=0;for(const [g,b] of TOP)if(!g&&t>=b&&t<b+.2)pt=max(pt,1-(t-b)*5);U.ates.value=pt;{const e=t-TK;U.pat.value=D>=11&&e>0&&e<2.6?exp(-e*1.3)*(.8+.2*sin(t*47)):0;U.patP.value.set(0,6,0).applyMatrix4(arabalar[4].o.matrixWorld);}
 // kamera: geniş açı, geminin çevresinde yavaşça döner
 const [,ug]=araba(0,t-.35),AC=[[0,.06,1],[6.6,.04,1],[11.0,.12,1],[15.4,.10,1],[17.6,.40,1.04],[19.4,.42,1.04],[20.9,.10,1],[24.2,.10,1],[28,.03,1],[31.5,-.10,1],[34.6,-.18,1],[37.5,-.06,1],[40.5,-.14,1],[44,-.10,1],[48,.08,1]].map(([a,b,c])=>[ZM(a),b,c]);let ia=0;while(ia<AC.length-2&&t>=AC[ia+1][0])ia++;const q=sm(AC[ia][0],AC[ia+1][0],t),ac=AC[ia][1]*(1-q)+AC[ia+1][1]*q,yk=AC[ia][2]*(1-q)+AC[ia+1][2]*q;
 const uzak=(49-5*n+2*sin(t*.29))*yk,u=ug*.6-sin(ac)*uzak,k=yer(s0-cos(ac)*uzak,u);k.y=16.5*yk-3.*n+1.2*sin(t*.23+1)+hy*.2;const sa=.012+.09*n*pt;k.y+=sa*(sin(t*31)+sin(t*47+1));k.x+=sa*sin(t*39+2);
 const h=yer(s0+24*cos(ac),ug*.6+sin(ac)*(20+16*sm(.25,.40,abs(ac))));h.y=7.2+hy*.15; kamera.position.copy(k);kamera.up.set(.018*sin(t*.6),1,0).normalize();kamera.lookAt(h);kamera.fov=58+5*n;kamera.updateProjectionMatrix();kamera.updateMatrixWorld(true); U.kam.value.copy(k);
 const ks=kapilar.map(q=>[abs(q.s-s0-12),q]).sort((a,b)=>a[0]-b[0]);const kk=kapilar.filter(q=>q.s==ks[0][1].s),sr=kapilar.filter(q=>q.s==kk[0].s+74).slice(0,1),on=kapilar.filter(q=>q.s==kk[0].s-74).slice(0,1);[...kk,...sr,...(on.length?on:sr)].forEach((q,i)=>{U.nA.value[i].copy(q.a);U.nB.value[i].copy(q.b);U.nC.value[i].set(q.c.r,q.c.g,q.c.b);});
 for(const o of sahne.children){const r=o.userData.s||(o.children[0]&&o.children[0].userData.s);if(r)o.visible=r[1]>s0-72&&r[0]<s0+560&&D>=(o.userData.ilk||0);}
 kolCoz(t,D,s0); for(const [b,m] of simM){const e=t-b;m.visible=D>=10&&e>0&&(b==UZUN?e<1.6&&sin(t*41)>-.75:e<.42&&!(e>.10&&e<.15));}
 kotuSim.visible=false;yag.visible=D>=8; parGuncelle(t,D);
 const og=yer(s0+10,0);isikK.position.copy(og).addScaledVector(U.gunes.value,120);isikK.lookAt(og);isikK.updateMatrixWorld(true);U.golgeM.value.multiplyMatrices(isikK.projectionMatrix,isikK.matrixWorldInverse); }
function cam(m,h){tamS.children[0].material=m;R.setRenderTarget(h);R.render(tamS,kamera);}
// Görüntü özellikleri hangi adımda açılır: 1 doku, 2 normal, 3 pürüz, 4 AO, 5 gölge+gün batımı, 6 fırtına, 7 SSR, 8 hareket bulanıklığı, 9 kenar ışığı, 10 hacimli sis, 11 ışıma+bloom, 12 ACES
const ESLE=[0,3,3,3,3,6,7,9,8,7,7,9,7];
function durumCiz(t,D,alt){ // D: 0..12 kaç kelime açık
 for(let i=0;i<13;i++)U.f.value[i]=i>0&&D>=ESLE[i]?1:0; R.setRenderTarget(topla);R.setClearColor(0,0);R.clear();
 const kapak=D>=8?1.3/30:0;
 for(let a=0;a<alt;a++){ const tt=t+((a+.5)/alt-.5)*kapak; yerlestir(tt,D); U.jx.value=((a*.7548777+.5)%1-.5)*2/W;U.jy.value=((a*.5698403+.5)%1-.5)*2/H;U.tohum.value=(floor(t*30)*7+a)%64;
  if(D>=6){kamera.layers.set(0);isikK.layers.set(0);golgeTak(true);const jx=U.jx.value,jy=U.jy.value;R.setRenderTarget(golgeH);R.clear();R.render(sahne,isikK);golgeTak(false);}
  kamera.layers.enable(0);kamera.layers.enable(1);U.VP.value.multiplyMatrices(kamera.projectionMatrix,kamera.matrixWorldInverse);U.iVP.value.copy(U.VP.value).invert();
  R.setRenderTarget(hedef);R.clear();R.render(sahne,kamera); U.pay.value=1/alt; cam(tamM.ara,topla); }
 let gi=topla.texture; if(D>=9)[...on,...bl].forEach((h,i)=>{tamM.blur.uniforms.t.value=gi;tamM.blur.uniforms.px.value.set((i<on.length?.7:1.4)/h.width,(i<on.length?.7:1.4)/h.height);tamM.blur.uniforms.esik.value=i==0?1.0:0;cam(tamM.blur,h);gi=h.texture;});
 // 7. adım yavaş yavaş kararır
 {const q=t-Z.adim[6];tamM.son.uniforms.poz.value=D==7?2.1-.95*sm(1.0,1.9,q):D==8?1.15:1;}
 cam(tamM.son,null); }
let golgeM,golgeMI;
function golgeTak(a){sahne.traverse(o=>{if(!o.isMesh||o.layers.mask!==1)return;if(a){o.userData.m=o.material;o.material=o.isInstancedMesh?golgeMI:golgeM;}else o.material=o.userData.m;});}
window.kur=(w,h)=>{W=w;H=h;cv=document.createElement('canvas');R=new THREE.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setPixelRatio(1);R.setSize(W,H,false);R.autoClear=false;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.getContext().getExtension('EXT_color_buffer_float');R.getContext().getExtension('EXT_float_blend');
 hud=document.createElement('canvas');hud.width=W;hud.height=H;document.body.appendChild(hud);ctx=hud.getContext('2d');sahne=new THREE.Scene();kamera=new THREE.PerspectiveCamera(58,W/H,.15,1500);isikK=new THREE.OrthographicCamera(-66,66,66,-66,1,320);
 golgeH=new THREE.WebGLRenderTarget(4096,4096,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});golgeH.depthTexture=new THREE.DepthTexture(4096,4096,THREE.FloatType);
 hedef=rt(W,H,{count:2,depthBuffer:true});hedef.depthTexture=new THREE.DepthTexture(W,H,THREE.FloatType);topla=rt(W,H,{type:THREE.FloatType});for(let w=W>>1,h=H>>1;w>=720;w>>=1,h>>=1)on.push(rt(w,h));const B=Math.min(W,720);for(let i=0;i<5;i++)bl.push(rt(B>>(i+1),(B*16/9)>>(i+1)));
 const v=x=>({value:x}),dz=n=>v(Array.from({length:n},()=>new V3())); U={f:v(new Array(13).fill(0)),T:v(0),kam:v(new V3()),kamV:v(new V3()),gunes:v(new V3(.36,.27,-1).normalize()),jx:v(0),jy:v(0),golge:v(golgeH.depthTexture),golgeM:v(new THREE.Matrix4()),tabela:v(tabelaDoku()),alt:v(0),gen:v(1),adim:v(0),uPar:v(-1),kol:dz(25),sims:v(0),pat:v(0),patP:v(new V3()),ates:v(0),tohum:v(0),nA:dz(5),nB:dz(5),nC:dz(5),aP:dz(6),aD:dz(6),VP:v(new THREE.Matrix4()),iVP:v(new THREE.Matrix4()),tC:v(hedef.textures[0]),tN:v(hedef.textures[1]),tD:v(hedef.depthTexture),px:v(new THREE.Vector2(1/W,1/H)),pay:v(1)};
 golgeM=mat(G.GOLGE_V,'precision highp float;out vec4 c;void main(){c=vec4(1.);}',{},{side:THREE.DoubleSide});
 golgeMI=golgeM.clone();golgeMI.defines={USE_INSTANCING:1};
 tamS=new THREE.Scene();const tg=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const tm=new THREE.Mesh(tg);tm.frustumCulled=false;tm.layers.enable(1);tamS.add(tm);const nd={depthTest:false,depthWrite:false};
 tamM.ara=mat(G.TAM_V,G.ARA_F(O),U,{...nd,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor});tamM.blur=mat(G.TAM_V,G.BLUR_F,{t:v(null),px:v(new THREE.Vector2()),esik:v(0)},nd);tamM.son=mat(G.TAM_V,G.SON_F,{t:v(topla.texture),b0:v(bl[0].texture),b1:v(bl[1].texture),b2:v(bl[2].texture),b3:v(bl[3].texture),b4:v(bl[4].texture),f:U.f,tohum:U.tohum,poz:v(1)},nd);
 sahneKur(); const gl=R.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');return e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):'?';};
// ---- yazılar
const KEL=[['Gerstner Waves','Mavi örtüyü okyanusa çevirir'],['Buoyancy','Gemileri dalgaya bindirir'],['PBR Materials','Plastiği ıslak tahtaya çevirir'],['Cloth Simulation','Yelkenleri rüzgârla şişirir'],['GPU Instancing','Tek ağacı ormana çevirir'],['Soft Shadows','Gün batımında gölge düşürür'],['Volumetric Clouds','Fırtınayı toplar'],['GPU Particles','Yağmuru başlatır'],['Emissive Bloom','Bütün fenerleri yakar'],['Fractal Lightning','Gökyüzünü yarar'],['Voronoi Fracture','Gemiyi parçalara böler'],['Inverse Kinematics','Artık yakalıyor']];
const SARI='#ffd23f'; function yaz(s,x,y,b,{r='#fff',k=800,a='left',al=1,en=0}={}){ctx.save();ctx.globalAlpha=al;ctx.font=`${k} ${b}px Bahnschrift, "Arial Narrow"`;ctx.fontStretch='semi-condensed';ctx.textAlign=a;ctx.textBaseline='alphabetic';ctx.shadowColor='rgba(0,0,0,.65)';ctx.shadowBlur=b*.22;ctx.shadowOffsetY=b*.05;ctx.fillStyle=r;if(en){const w=ctx.measureText(s).width;if(w>en)ctx.font=`${k} ${b*en/w}px Bahnschrift`;}ctx.fillText(s,x,y);const w=ctx.measureText(s).width;ctx.restore();return w;}
function arayuz(t,cta){ ctx.save();ctx.scale(W/1080,W/1080); const g=ctx.createLinearGradient(0,0,0,560);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1080,560);
 const X=66,A=Z.adim; let ek=A.filter(a=>t>=a).length, ara=Z.ara.find(([b],i)=>{const son=A.find(a=>a>b);return t>=b&&t<son;}); const gir=b=>{const q=sm(0,.18,t-b);return{al:q,dx:(1-q)*-26};};
 if(t<Z.gelen){yaz('İstediğin bu',X,300,82,{al:1});} else if(t<Z.yazma){const q=gir(Z.gelen);yaz('Gelen bu',X+q.dx,300,82,{al:q.al});}
 else if(t<A[0]){const q=gir(Z.yazma);const w=yaz('“gerçekçi yap”',X+q.dx,300,82,{al:q.al});const c=sm(Z.yazma+.45,Z.yazma+.8,t);if(c>0){ctx.strokeStyle='#e5223a';ctx.lineWidth=11;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X-12,278);ctx.lineTo(X-12+(w+24)*c,268);ctx.stroke();}const q2=sm(Z.yazma+1.0,Z.yazma+1.25,t);yaz('Bu 12 kelimeyi yaz',X,372,50,{al:q2,k:600});}
 else if(t>=Z.kiyas&&(t<Z.cta||!cta)){const q=gir(Z.kiyas);yaz('Aynı deniz',X+q.dx,300,82,{al:q.al});yaz('12 kelime sonra',X+q.dx,366,50,{al:q.al,k:600});}
 else if(t>=Z.cta){const q=gir(Z.cta);yaz('Yorumlara',X+q.dx,270,72,{al:q.al});const w=yaz('KORSAN',X,412,150,{r:SARI,al:sm(.3,.5,t-Z.cta)});yaz('yaz',X+w+20,412,72,{al:sm(.3,.5,t-Z.cta)});yaz('12 komut mesajından gelsin',X,486,48,{k:600,al:sm(.6,.8,t-Z.cta)});}
 else if(ara){const q=gir(ara[0]);yaz(ara[1],X+q.dx,300,80,{al:q.al,en:900});}
 else {const q=gir(A[ek-1]);const w=yaz(String(ek),X,206,64,{r:SARI});yaz('/12',X+w+4,206,40,{});yaz(KEL[ek-1][0],X+q.dx,300,80,{al:q.al,en:920});yaz(KEL[ek-1][1],X+q.dx,364,48,{al:sm(.12,.32,t-A[ek-1]),k:600});}
 ctx.save();ctx.globalAlpha=.58;ctx.font='600 36px Bahnschrift, "Arial Narrow"';ctx.textAlign='left';ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=8;ctx.fillStyle='#fff';ctx.fillText('@emirtruvax',66,1440);ctx.restore(); ctx.restore(); }
const GEC0=.5; // önce kelime görünür, yarım saniye sonra çizgi geçer
const durum=t=>t<Z.gelen?12:Z.adim.filter(a=>t>=a+GEC0).length;
function cizgi(x){const g=ctx.createLinearGradient(x-26,0,x+26,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(x-26,0,52,H);ctx.fillStyle='#fff';ctx.fillRect(x-2,0,4,H);}
window.kare=(t,o={})=>{const alt=o.alt||8,cta=o.cta!==false; let D=o.D??durum(t),D2=-1,x=0; if(o.D===undefined){const g=.95;const s=[Z.gelen,...Z.adim.map(a=>a+GEC0)].filter(a=>t>=a&&t<a+g).pop();if(s!==undefined){D2=s==Z.gelen?12:D-1;x=min((t-s)/g,1);}
  if(t>=Z.kiyas){const b=cta?Z.cta:Z.sureShorts-.5,k=Z.kiyas;D2=0;x=t<b? 1-.52*sm(k,k+.6,t)+.10*sin(max(t-k-.6,0)*1.6)*sm(k+.6,k+1.2,t) : 0; if(t>=b-.4)x=(1-.52+.10*sin(max(b-.4-k-.6,0)*1.6))*(1-sm(b-.4,b,t));
   if(x<=.001)D2=-1; }}
 ctx.setTransform(1,0,0,1,0,0);
 if(D2<0){durumCiz(t,D,alt);ctx.drawImage(cv,0,0);} else { const sol=t>=Z.kiyas?D2:D,sag=t>=Z.kiyas?D:D2; const X=Math.round((t>=Z.kiyas?(1-x)*0+min(x,1):x)*W);
  const bol=t>=Z.kiyas?Math.round((x>=.999?0:x)*W):X; durumCiz(t,sag,alt);ctx.drawImage(cv,0,0); if(bol>0){durumCiz(t,sol,alt);ctx.drawImage(cv,0,0,bol,H,0,0,bol,H);} if(bol>2&&bol<W-2)cizgi(bol);}
 if(o.yazi!==false)arayuz(t,cta); };
window.al=(t,o,q=.94)=>{window.kare(t,o);return hud.toDataURL('image/jpeg',q);};
