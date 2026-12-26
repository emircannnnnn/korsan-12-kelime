// Ortak gölgeleyici parçaları. f[i] = i. kelime açık mı (0/1)
export const ORTAK=`
precision highp float; precision highp int;
uniform float f[13]; uniform float T; uniform vec3 kam; uniform vec3 gunes; uniform float gen,sims,ates;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float n2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(h21(i),h21(i+vec2(1,0)),u.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float dalga(vec2 p,out vec2 g){float h=0.;g=vec2(0.);
 #define DD(a,k,x,y,w) {vec2 e=normalize(vec2(x,y));float f0=dot(p,e)*k+w*T;h+=a*sin(f0);g+=e*(a*k*cos(f0));}
 DD(.55,.16,.25,1.,.9) DD(.34,.27,1.1,-.6,1.25) DD(.20,.43,-.7,.8,1.7) DD(.10,.74,2.2,.3,2.3) DD(.055,1.23,-1.7,-1.,3.1)
 g*=gen;return h*gen;}
vec3 gok(vec3 d){
 float y=max(d.y,0.);
 vec3 duz=mix(vec3(.55,.78,.90),vec3(.12,.36,.68),smoothstep(0.,.55,y));
 if(f[1]<.5) return duz;
 float g=max(dot(d,gunes),0.);
 if(f[5]<.5){ vec3 c=mix(vec3(.52,.64,.72),vec3(.10,.24,.46),smoothstep(-.02,.45,y)); vec2 q=d.xz/(y+.13); float b=fbm(q*.8+vec2(T*.012,0.)),b2=fbm(q*2.3+7.+b*1.5); float m=smoothstep(.42,.66,b*.65+b2*.42);
  return mix(c,mix(vec3(.42,.48,.55),vec3(.92,.94,.95),smoothstep(.35,.7,b2+.1)),m*.9*smoothstep(-.01,.1,d.y)); }
 if(f[6]>.5){ vec3 c=mix(vec3(.050,.085,.110),vec3(.008,.016,.030),smoothstep(-.02,.42,y)); vec2 q=d.xz/(y+.13); float b=fbm(q*.8+vec2(T*.03,0.)),b2=fbm(q*2.2+7.+b*1.5); float m=smoothstep(.34,.66,b*.65+b2*.42);
  c=mix(c,mix(vec3(.010,.016,.024),vec3(.10,.15,.20),smoothstep(.7,.25,b2)*(.25+1.6*pow(g,4.))),m*.9*smoothstep(-.01,.1,d.y));
  c+=vec3(.75,.88,1.)*(smoothstep(.9986,.9991,g)*1.5+pow(g,60.)*.30)*(1.-m*.5); return c+vec3(.55,.70,1.)*sims*(.10+.8*b)*smoothstep(-.05,.3,d.y); }
 vec3 c=mix(vec3(.60,.34,.20),vec3(.035,.085,.13),smoothstep(-.02,.42,y));
 c+=vec3(1.,.42,.13)*pow(g,6.)*.55;
 vec2 q=d.xz/(y+.13);
 float b=fbm(q*.85+vec2(T*.012,0.)), b2=fbm(q*2.1+7.+b*1.5);
 float m=smoothstep(.36,.68,b*.65+b2*.42);
 vec3 bul=mix(vec3(.028,.052,.072),vec3(.88,.42,.22),smoothstep(.75,.25,b2)*(.25+.75*pow(g,2.5)));
 c=mix(c,bul,m*.85*smoothstep(-.01,.1,d.y));
 c+=vec3(1.,.72,.42)*(smoothstep(.9990,.9995,g)*2.2+pow(g,120.)*.6)*(1.-m*.55);
 return c;}
vec3 dag(vec3 d,vec3 c){ // uzak dağ silueti
 float a=atan(d.x,-d.z);
 for(int i=0;i<2;i++){float k=float(i);
  float r=.0; float x=a*(5.+k*4.)+k*9.; r=1.-abs(2.*n2(vec2(x,k*3.))-1.); r=r*.6+.3*n2(vec2(x*3.3,4.))+.1*n2(vec2(x*9.,8.));
  float hh=(.115-.05*k)*smoothstep(.42,.95,r)-.004;
  vec3 dc=f[1]<.5? mix(vec3(.34,.50,.60),vec3(.30,.50,.33),k): (f[5]<.5?mix(vec3(.30,.41,.48),vec3(.13,.23,.21),k):f[6]>.5?mix(vec3(.026,.042,.055),vec3(.010,.017,.022),k):mix(vec3(.20,.125,.11),vec3(.055,.045,.050),k));
  if(f[5]>.5&&f[6]<.5) dc+=vec3(.35,.15,.05)*pow(max(dot(d,gunes),0.),10.)*(1.-k*.5);
  c=mix(c,dc,smoothstep(hh+.0015,hh-.0015,d.y));}
 return c;}
`;
export const UBER_V=`
uniform float T,gen;
in vec3 position; in vec3 normal; in vec2 uv; in vec3 aCol; in vec4 aMat;
#ifdef USE_INSTANCING
in mat4 instanceMatrix;
#endif
uniform mat4 modelMatrix,viewMatrix,projectionMatrix; uniform float jx,jy;
out vec3 vP,vN,vL,vLN,vC; out vec4 vM; out vec2 vU;
void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
 m=m*instanceMatrix;
#endif
 vec3 ps=position; vec3 nn=normal; if(aMat.w>8.5&&aMat.w<9.5){ps.z+=sin(position.x*2.6-T*9.)*.16*position.x;ps.y-=.05*position.x*position.x;} else if(aMat.w>7.5&&aMat.w<8.5)ps.z+=sin(T*3.1+position.y*.9+position.x)*.05;
 if(aMat.w>9.5){ float v=position.y/34.,fz=aMat.y; float a1=v*v*2.2+sin(T*1.3+fz*1.7-v*3.)*.35*v,a2=sin(T*.9+fz*2.3-v*4.)*.5*v; float L0=position.y; vec3 e=vec3(sin(T*.9+fz*2.3-v*3.)*3.2*v*v, L0*(1.-.16*v*v), 0.); e.z+=8.5*v*v+sin(T*1.3+fz*1.7-v*4.5)*2.6*v; if(v>.62){float w0=(v-.62)*7.;e.y-=w0*w0*.62;e.z+=w0*1.1;}
  float c1=cos(a1*.6),s1=sin(a1*.6); ps=e+vec3(position.x,-position.z*s1,position.z*c1); nn=vec3(normal.x,normal.y*c1-normal.z*s1,normal.z*c1+normal.y*s1); }
 vec4 w=m*vec4(ps,1.);
 if(aMat.w>1.5&&aMat.w<2.5){vec2 p=w.xz;float h=0.;vec2 g=vec2(0.);
 #define DD(a,k,x,y,q) {vec2 e=normalize(vec2(x,y));float f0=dot(p,e)*k+q*T;h+=a*sin(f0);g+=e*(a*k*cos(f0));}
 DD(.55,.16,.25,1.,.9) DD(.34,.27,1.1,-.6,1.25) DD(.20,.43,-.7,.8,1.7) DD(.10,.74,2.2,.3,2.3) DD(.055,1.23,-1.7,-1.,3.1)
 w.y+=h*gen;nn=normalize(vec3(-g.x*gen,1.,-g.y*gen));} vP=w.xyz; vN=mat3(m)*nn; vL=position; vLN=normal; vC=aCol; vM=aMat; vU=uv;
 gl_Position=projectionMatrix*viewMatrix*w; gl_Position.xy+=vec2(jx,jy)*gl_Position.w; }`;
export const UBER_F=(ORTAK)=>ORTAK+`
in vec3 vP,vN,vL,vLN,vC; in vec4 vM; in vec2 vU;
layout(location=0) out vec4 oC; layout(location=1) out vec4 oN;
uniform sampler2D golge,tabela; uniform mat4 golgeM; uniform vec3 serit; uniform float alt;
uniform vec3 nA[5],nB[5],nC[5]; uniform vec3 aP[6],aD[6]; uniform float tohum;
float golgeOku(vec3 p,vec3 n){ vec4 q=golgeM*vec4(p+n*.06,1.); vec3 s=q.xyz*.5+.5;
 if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;
 float a=h21(gl_FragCoord.xy+tohum*17.)*6.283,r=0.; 
 float ort=0.,say=0.;
 for(int i=0;i<8;i++){float k=(float(i)+.5)/8.;float t=a+float(i)*2.4;float z=texture(golge,s.xy+vec2(cos(t),sin(t))*sqrt(k)*.006).r;if(z<s.z-.0008){ort+=z;say++;}}
 if(say<.5)return 1.; float en=clamp((s.z-ort/say)*.22,.0006,.008);
 for(int i=0;i<16;i++){float k=(float(i)+.5)/16.;float t=a+float(i)*2.4;r+=texture(golge,s.xy+vec2(cos(t),sin(t))*sqrt(k)*en).r<s.z-.0008?0.:1.;}
 return r/16.;}
float ggx(vec3 n,vec3 v,vec3 l,float r){vec3 h=normalize(v+l);float a=r*r;a*=a;float d=max(dot(n,h),0.);d=d*d*(a-1.)+1.;float nl=max(dot(n,l),0.),nv=max(dot(n,v),.05);return a/(3.14*d*d)*nl/(4.*max(nl,.1)*nv+.05);}
vec3 kabar(vec3 p,vec3 n,float h){vec3 a=dFdx(p),b=dFdy(p);vec3 r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);
 vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
float catlak(vec2 p){vec2 i=floor(p),u=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float d=length(g+h22(i+g)-u);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){
 int tip=int(vM.w+.5); vec3 alb=vC; float ru=vM.x,me=vM.y,em=vM.z; float yans=0.;
 vec3 V=normalize(kam-vP); float uz=length(kam-vP);
 vec3 dn=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(dn,V)<0.)dn=-dn;
 vec3 N=normalize(vN); if(dot(N,V)<0.&&tip!=2)N=-N;
 if(f[1]<.5)N=dn;
 float yk=1.-smoothstep(45.,130.,uz);
 if(tip==2){ // deniz
  float iz=0.,hal=0.; for(int i=0;i<6;i++){vec2 l=vP.xz-(aP[i].xz+aD[i].xz*8.);float a=-dot(l,aD[i].xz),y=abs(dot(l,vec2(-aD[i].z,aD[i].x)));
    iz+=smoothstep(7.,13.,a)*exp(-max(a,0.)*.028)*(exp(-pow((y-1.2-.20*max(a-7.,0.))/(.5+.035*abs(a)),2.))+.75*exp(-pow(y/(1.5+.03*abs(a)),2.))*exp(-max(a-12.,0.)*.03));
    vec2 e=vec2(y/3.0,a/8.8);hal+=smoothstep(1.32,1.0,length(e));}
  if(f[1]<.5){ alb=mix(vec3(.10,.42,.74),vec3(.16,.52,.82),step(.5,n2(vP.xz*.10))); alb=mix(alb,vec3(.95),step(.62,iz+hal*.8)); }
  else { float yu=vP.y/gen; float b1=fbm(vP.xz*.9+vec2(T*.25,0.)),b2=fbm(vP.xz*3.3-T*.35);
   alb=mix(vec3(.006,.070,.105),vec3(.030,.235,.250),smoothstep(-.2,1.3,yu)*.8+.35*fbm(vP.xz*.07)-.1);
   float k=clamp(iz*.62+hal*.75+smoothstep(.65,1.2,yu+(b1-.5)*1.2)*.62,0.,1.); float kp=smoothstep(1.02-k*.80,1.22-k*.62,b1*.62+b2*.72); alb=mix(alb,vec3(.70,.78,.80),kp*.88);
   if(f[3]>.5)alb*=mix(.36,1.,kp); ru=.85; if(f[2]>.5){float h=3.1*(n2(vP.xz*.9+vec2(T*.5,T*.3))*.20+n2(vP.xz*2.1-vec2(T*.6,T*.2))*.075)+n2(vP.xz*4.6-vec2(T*.8,0.))*.022+kp*.03; N=kabar(vP,N,h*mix(.35,1.,yk));}
   if(f[3]>.5){ ru=mix(.13,.7,kp); yans=1.*step(0.,1.)*(1.-kp*.85); if(f[6]>.5){vec2 w=vP.xz*3.;float rp=0.;for(int q=0;q<2;q++){vec2 c=floor(w)+.5,o=(h22(c+float(q)*7.)-.5)*.6;float ph=fract(T*1.9+h21(c+float(q)*3.));float d=length(w-c-o);rp+=sin((d-ph*.6)*30.)*smoothstep(.14,.0,abs(d-ph*.55))*(1.-ph);w=w*1.31+3.;}N=kabar(vP,N,rp*.012*yk);} }
  }
 } else if(tip==1){ // tahta
  if(f[1]>.5){ float y=vL.y*3.1+.04*sin(vL.z*.7),e=fract(y),sr=floor(y); float dm=fbm(vec2(vL.z*1.2+sr*7.,y*9.)+vL.x*.4); alb*=.55+.85*dm; alb*=.75+.5*h11(sr+floor(vL.z*.35+sr*.37)*3.); float ar=smoothstep(.07,.0,min(e,1.-e))*yk; alb*=1.-.65*ar; alb=mix(alb,vec3(.035,.055,.035),smoothstep(1.5,-.4,vP.y+dm)*.7);
   if(f[2]>.5)N=kabar(vP,N,(dm*.075-ar*.11)*yk);
   if(f[3]>.5){float is=clamp(smoothstep(3.4,.4,vP.y)+f[6]*.6,0.,1.);ru=mix(.78,.24,is);alb*=1.-.4*is;} }
 } else if(tip==8||tip==9){ // yelken, bayrak
  float ds=0.; if(me>.5){vec2 z=tip==9?(vU-.5)*vec2(1.75,1.0)+.5:(vU-.5)*vec2(1.65,1.05)+.5; ds=(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.)?texture(tabela,z).r:0.;}
  if(f[1]>.5){float k=fbm(vL.xy*1.4),dk=smoothstep(.035,.0,abs(fract(vL.x*.8)-.5)*1.25);alb*=.62+.62*k;alb*=1.-.35*dk;alb=mix(alb,alb*vec3(.45,.40,.34),smoothstep(.55,.75,fbm(vL.xy*.6+vC.xy*9.)));if(f[2]>.5&&tip==8)N=kabar(vP,N,(fbm(vec2(vL.x*1.1,vL.y*3.2))*.42-dk*.06)*yk);}
  alb=mix(alb,f[1]>.5?vec3(.62,.58,.50):vec3(.95),ds*.93); me=0.;
 } else if(tip==10){ me=0.; if(f[1]>.5){float k=fbm(vL.xy*vec2(1.6,.9)+vL.z);alb*=.45+1.1*k;alb=mix(alb,vec3(.05,.10,.09),smoothstep(.5,.75,fbm(vL.yz*.5+3.))*.6);if(f[2]>.5)N=kabar(vP,N,fbm(vL.xy*2.2+vL.z*2.)*.30*yk);} if(f[3]>.5)ru=.16;
 } else if(tip==7){ // ada
  float eg=normalize(vN).y; if(f[1]<.5){alb=vP.y<1.1?vec3(.93,.82,.52):eg<.62?vec3(.52,.48,.44):vec3(.30,.62,.26);}
  else{float b=fbm(vP.xz*.5),y=vP.y+(b-.5)*1.6; vec3 ku=mix(vec3(.36,.27,.16),vec3(.50,.39,.24),n2(vP.xz*5.)),ye=mix(vec3(.030,.060,.020),vec3(.085,.115,.035),fbm(vP.xz*1.3)),ka=mix(vec3(.07,.06,.052),vec3(.17,.145,.12),fbm(vec2(vP.x+vP.z,vP.y*2.)*.7)); alb=mix(ku,ye,smoothstep(1.0,2.0,y)); alb=mix(alb,ka,smoothstep(.80,.60,eg+(b-.5)*.25)); alb*=mix(.45,1.,smoothstep(.1,1.,vP.y)); if(f[2]>.5)N=kabar(vP,N,fbm(vP.xz*1.6+vP.y)*.55*yk); if(f[3]>.5)ru=mix(.25,.95,smoothstep(.2,1.1,vP.y));}
 }
 else if(tip==5){ if(f[1]>.5)alb*=.45+.9*n2(vP.xz*3.+vP.y*2.); else alb*=2.6; }
 else if(f[1]>.5&&em<.01){ alb*=.7+.5*n2(vP.xz*4.+vP.y*3.); if(f[2]>.5&&tip==6)N=kabar(vP,N,fbm(vP.xz*2.+vP.y)*.35*yk); }
 if(f[3]<.5&&tip!=2)ru=max(ru,.75);
 vec3 c;
 if(f[1]<.5){ float l=max(dot(N,normalize(vec3(.35,.85,.45))),0.); c=alb*(.55+.55*l); if(em>.0)c=alb; }
 else {
  vec3 L=gunes; float nl=max(dot(N,L),0.); float sh=1.; if(f[5]>.5)sh=golgeOku(vP,normalize(vN));
  float gec=f[6],ak=f[5]*(1.-f[6]); vec3 gk=gec>.5?vec3(.42,.60,.90)*.75:ak>.5?vec3(1.,.55,.26)*3.6:vec3(1.,.95,.84)*1.55; vec3 amb=gec>.5?mix(vec3(.020,.030,.038),vec3(.075,.115,.155),N.y*.5+.5):ak>.5?mix(vec3(.13,.10,.09),vec3(.24,.26,.36),N.y*.5+.5):mix(vec3(.24,.27,.27),vec3(.52,.60,.66),N.y*.5+.5);
  float ys=1.; if(f[5]>.5)ys=mix(.38,1.,sh); // gölgede gökyüzü de biraz kapanır
  c=alb*(amb*ys+gk*nl*sh);
  float sp=f[3]>.5?1.:.15; c+=gk*ggx(N,V,L,max(ru,.12))*sh*sp*(tip==2?(f[6]>.5?.55:.34):.6);
  for(int i=0;i<5;i++){ vec3 a=nA[i],ab=nB[i]-a; vec3 q=a+ab*clamp(dot(vP-a,ab)/dot(ab,ab),0.,1.); vec3 l=q-vP; float d2=dot(l,l); l*=inversesqrt(d2);
   vec3 k=nC[i]*(f[11]>.5?3.6:1.2)/(1.+d2*.035)*smoothstep(6000.,2500.,d2); c+=k*(alb*max(dot(N,l)*.8+.2,0.)+ggx(N,V,l,max(ru,.22))*.06*sp); }
  for(int i=0;i<6;i++){ vec3 l=aP[i]-vP; float d=length(l); l/=d; c+=vec3(1.,.55,.20)*(alb*max(dot(N,l)*.8+.2,0.)+ggx(N,V,l,max(ru,.25))*.05*sp)*(f[11]>.5?6.5:1.1)/(1.+d*d*.12); }
  if(ates>0.){ vec3 l=aP[0]+aD[0]*9.-vec3(0,4.,0)-vP; float d=length(l); c+=vec3(1.,.55,.2)*alb*ates*3.5/(1.+d*d*.03); }
  c+=alb*vec3(.55,.70,1.)*sims*1.1*(.4+.6*max(N.y,0.));
  if(tip==8||tip==9)c+=alb*gk*max(dot(-N,L),0.)*.50*(f[5]>.5?mix(.55,1.,golgeOku(vP+L*2.6,L)):1.);
  if(tip==2)c+=vec3(.015,.16,.13)*gk*pow(max(dot(V,-L),0.),3.)*smoothstep(-.1,1.2,vP.y/gen)*(f[2]>.5?.45:.1);
  float fr=pow(1.-max(dot(N,V),0.),5.);
  if(f[3]>.5){ vec3 R=reflect(-V,N); R.y=abs(R.y); vec3 e=dag(R,gok(R)); float F=(tip==1?.04:.025)+.9*fr; float w=tip==2?yans:(1.-ru)*.8; c+=e*F*w*(tip==2?1.:.55); }
  if(f[9]>.5&&(tip!=2&&tip!=7&&tip!=5&&tip!=6)){ float r=pow(1.-max(dot(N,V),0.),2.3); vec3 rk=vec3(.50,.80,1.25)*(.8+1.4*max(dot(N,gunes),0.))+vec3(.25,.40,.60)*max(N.y,0.);
   for(int i=0;i<3;i++){vec3 l=(nA[i]+nB[i])*.5-vP;float d2=dot(l,l);rk+=nC[i]*max(dot(N,l*inversesqrt(d2)),0.)*4./(1.+d2*.02);} c+=rk*r*(tip>=8?mix(vec3(.45),alb*2.5,.35)*1.5:vec3(.42)); }
  if(em>.0){ c=vC*(f[11]>.5?em*2.6:(f[6]>.5?.55:.85)); }
 }
 oC=vec4(max(c,0.),1.); oN=vec4(N*.5+.5,yans);
}`;
export const GOK_F=O=>O+`in vec2 q; layout(location=0) out vec4 oC; layout(location=1) out vec4 oN; uniform mat4 iVP;
void main(){vec4 a=iVP*vec4(q,1.,1.);vec3 d=normalize(a.xyz/a.w-kam);oC=vec4(dag(d,gok(d)),1.);oN=vec4(.5,1.,.5,0.);}`;
export const TAM_V=`in vec3 position; out vec2 q; void main(){q=position.xy;gl_Position=vec4(position.xy,.99999,1.);}`;
export const PAR_V=`in vec3 position; in vec4 iP; in vec4 iC; in vec2 iK; uniform mat4 viewMatrix,projectionMatrix; uniform float jx,jy; out vec2 q; out vec4 c; out vec2 k; out vec3 w;
void main(){q=position.xy;c=iC;k=iK;vec4 v=viewMatrix*vec4(iP.xyz,1.);w=iP.xyz;v.xy+=position.xy*iP.w;gl_Position=projectionMatrix*v;gl_Position.xy+=vec2(jx,jy)*gl_Position.w;}`;
export const PAR_F=O=>O+`in vec2 q; in vec4 c; in vec2 k; in vec3 w; layout(location=0) out vec4 oC; layout(location=1) out vec4 oN;
uniform vec3 aP[6],aD[6];
void main(){float r=length(q); oN=vec4(0.);
 if(k.x<.5){ if(r>.62)discard; float l=q.y>-.05?1.:.8; oC=vec4(c.rgb*l,1.); return; }
 if(k.x>1.5){ float a=smoothstep(1.,.0,r); a*=a; oC=vec4(c.rgb*(f[11]>.5?6.:1.3),a*c.a); return; }
 float n=fbm(q*1.6+k.y*37.); float a=smoothstep(1.,.15,r+(n-.5)*1.1)*c.a;
 vec3 isik=f[6]>.5?vec3(.10,.14,.18):f[5]>.5?vec3(.42,.37,.35)+vec3(1.,.5,.22)*.55*(.4+.6*max(q.y+.3,0.)):vec3(.85,.88,.90);
 for(int i=0;i<6;i++){vec3 l=w-aP[i];isik+=vec3(1.,.6,.25)*(f[11]>.5?2.2:.7)/(1.+dot(l,l)*.12);} isik+=vec3(.55,.7,1.)*sims;
 oC=vec4(c.rgb*isik*(.75+.5*n),a);}`;
export const YAG_V=`in vec3 position; in vec4 iR; uniform mat4 viewMatrix,projectionMatrix; uniform float T,jx,jy; uniform vec3 kam,kamV; out vec2 q; out float a;
void main(){ vec3 kt=vec3(34.,26.,60.); vec3 hz=vec3(-5.,-19.-iR.w*4.,1.5); vec3 p=iR.xyz*kt+hz*T; vec3 o=kam-vec3(17.,12.,58.); p=mod(p-o,kt)+o;
 vec3 g=normalize(hz)*.55; vec4 A=viewMatrix*vec4(p,1.),B=viewMatrix*vec4(p-g,1.); vec4 v=mix(A,B,position.y*.5+.5); vec2 d=normalize(B.xy-A.xy+1e-5); v.xy+=vec2(-d.y,d.x)*position.x*(.006+.0011*-v.z); q=position.xy; a=smoothstep(.8,3.,-v.z)*smoothstep(58.,25.,-v.z)*(.42+.55*iR.w);
 gl_Position=projectionMatrix*v; gl_Position.xy+=vec2(jx,jy)*gl_Position.w;}`;
export const YAG_F=`precision highp float; in vec2 q; in float a; layout(location=0) out vec4 oC; layout(location=1) out vec4 oN; void main(){oN=vec4(0.);oC=vec4(vec3(.55,.66,.76),a*(1.-abs(q.x))*smoothstep(1.,.6,abs(q.y)));}`;
export const GOLGE_V=`in vec3 position;
#ifdef USE_INSTANCING
in mat4 instanceMatrix;
#endif
uniform mat4 modelMatrix,viewMatrix,projectionMatrix; void main(){mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.);}`;
// Bir alt kareyi tamamlar: AO, yansıma, sis
export const ARA_F=O=>O+`in vec2 q; layout(location=0) out vec4 oC; uniform sampler2D tC,tN,tD; uniform mat4 iVP,VP; uniform vec2 px; uniform float tohum,pay,yagYok;
uniform vec3 nA[5],nB[5],nC[5]; uniform vec3 aP[6],aD[6];
vec3 yer(vec2 u,float d){vec4 a=iVP*vec4(u*2.-1.,d*2.-1.,1.);return a.xyz/a.w;}
void main(){ vec2 u=q*.5+.5; float d=texture(tD,u).r; vec3 c=texture(tC,u).rgb; vec4 g=texture(tN,u); bool gokMu=d>=.999995;
 vec3 P=yer(u,d); vec3 N=normalize(g.xyz*2.-1.); vec3 D=normalize(yer(u,.9)-kam); float uz=gokMu?900.:length(P-kam); float j=fract(h21(gl_FragCoord.xy)+tohum*.618034);
 if(f[4]>.5&&!gokMu&&uz<190.){ float o=0.; for(int i=0;i<14;i++){float k=(float(i)+j)/14.;float a=float(i)*2.4+j*6.283;float z=1.-k*.95;float r=sqrt(1.-z*z);vec3 s=vec3(cos(a)*r,sin(a)*r,z);
   vec3 t=normalize(abs(N.y)<.9?cross(N,vec3(0,1,0)):cross(N,vec3(1,0,0))),b=cross(N,t); vec3 w=P+N*.03+(t*s.x+b*s.y+N*s.z)*(.25+3.4*fract(k*7.3+j)); vec4 v=VP*vec4(w,1.);v.xyz/=v.w;vec2 e=v.xy*.5+.5; vec3 Q=yer(e,texture(tD,e).r); float dq=length(Q-kam),dw=length(w-kam); o+=step(dq,dw-.03)*smoothstep(8.,2.,dw-dq);}
  c*=mix(1.,pow(clamp(1.-o/14.*1.35,0.,1.),2.6),smoothstep(190.,110.,uz)); }
 if(f[7]>.5&&g.a>.02&&!gokMu&&uz<200.){ vec3 V=normalize(P-kam); vec3 n=normalize(N+(vec3(h21(gl_FragCoord.xy+tohum*3.),0.,h21(gl_FragCoord.yx+tohum*5.))-vec3(.5,0.,.5))*.022); n=normalize(mix(n,vec3(0.,1.,0.),.55)); vec3 R=reflect(V,n); if(R.y>.0){
   float st=.5,tt=.2+j*.3; vec3 bul=vec3(-1.); for(int i=0;i<40;i++){ vec3 w=P+R*tt; vec4 v=VP*vec4(w,1.); if(v.w<.1)break; v.xyz/=v.w; vec2 e=v.xy*.5+.5; if(e.x<0.||e.x>1.||e.y<0.||e.y>1.)break; float ds=texture(tD,e).r; if(ds<.999995){float a=length(yer(e,ds)-kam),b=length(w-kam); if(b>a&&b-a<st*2.2+.4){bul=texture(tC,e).rgb;break;}} tt+=st; st*=1.115; }
   float F=.42+.58*pow(1.-max(dot(-V,n),0.),3.); if(bul.x>=0.)c=mix(c,min(bul*2.1,vec3(3.2)),min(F*g.a*1.1,.92)); } }
 // sis
 if(f[1]<.5){ if(!gokMu)c=mix(c,vec3(.50,.66,.80),1.-exp(-uz*.0011)); }
 else { vec3 sr=f[5]<.5?vec3(.60,.70,.76):f[6]>.5?vec3(.085,.135,.17):mix(vec3(.36,.24,.21),vec3(1.1,.56,.26),pow(max(dot(D,gunes),0.),4.)*.8); float s=1.-exp(-min(uz,600.)*(f[6]>.5?.0036:.0022)); if(!gokMu)c=mix(c,sr*(f[6]>.5?.42:.75),s*.85); else c=mix(c,sr*(f[6]>.5?.5:.8),(f[6]>.5?.45:.12)*smoothstep(.35,0.,D.y));
  if(f[10]>.5){ float L=min(uz,130.); int A=18; float ad=L/float(A); vec3 is=vec3(0.); L=L; float ge=1.; for(int i=0;i<A;i++){ vec3 w=kam+D*(float(i)+j)*ad; float yo=.55+.9*n2(w.xz*.22+vec2(T*.5,w.y*.6)); float yg=yo*.0125*exp(-max(w.y,0.)*.075);
    vec3 k=vec3(.45,.65,.95)*.30*pow(max(dot(D,gunes),0.),5.)+vec3(.040,.062,.078);
    for(int m=0;m<6;m++){vec3 l=w-aP[m];k+=vec3(1.,.52,.18)*(f[11]>.5?4.2:3.)/(1.+dot(l,l)*.11);} k+=vec3(.55,.70,1.)*sims*.07;
    for(int m=0;m<5;m++){vec3 a=nA[m],ab=nB[m]-a;vec3 l=a+ab*clamp(dot(w-a,ab)/dot(ab,ab),0.,1.)-w;k+=nC[m]*1.1/(1.+dot(l,l)*.10);}
    is+=ge*k*yg*ad; ge*=exp(-yg*ad*.55);} c=c*ge+is; } }
 if(any(isnan(c)))c=vec3(0.); oC=vec4(min(c,vec3(40.))*pay,1.);}`;
export const BLUR_F=`precision highp float; in vec2 q; out vec4 oC; uniform sampler2D t; uniform vec2 px; uniform float esik;
void main(){vec2 u=q*.5+.5;vec3 c=vec3(0.);float w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){float k=exp(-float(x*x+y*y)*.35);vec3 s=texture(t,u+vec2(x,y)*px).rgb;if(esik>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(esik,esik*2.2,l);s=min(s,vec3(12.));}c+=s*k;w+=k;}oC=vec4(c/w,1.);}`;
export const SON_F=`precision highp float; in vec2 q; out vec4 oC; uniform sampler2D t,b0,b1,b2,b3,b4; uniform float f[13]; uniform float tohum,poz;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+tohum)*43758.5);}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;v=a/b;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}
void main(){vec2 u=q*.5+.5;vec3 c=texture(t,u).rgb; if(f[11]>.5)c+=(texture(b0,u).rgb*.5+texture(b1,u).rgb*.42+texture(b2,u).rgb*.34+texture(b3,u).rgb*.26+texture(b4,u).rgb*.2)*.42;
 if(f[12]>.5){c=aces(c*1.55*poz);float l=dot(c,vec3(.3,.6,.1));c=mix(c,c*vec3(1.05,1.0,.93),smoothstep(.3,.9,l));c=mix(c,c*vec3(.90,1.0,1.10),smoothstep(.35,.0,l)*.8);c=mix(c,c*c*(3.-2.*c),.35);c=mix(vec3(l),c,1.18);c*=1.-.30*dot(q*vec2(.75,.62),q*vec2(.75,.62));}
 c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));oC=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);}`;
