import * as THREE from 'three';
// Parçaları tek geometride toplar: renk + malzeme (pürüz, metal, ışıma, tip) köşe verisi olur
import {mergeGeometries,toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(1,1,1));
export {M};
export class Parca{ constructor(){this.g=[];}
 ekle(geo,m,renk,mat,crease=0){ let g=geo.index?geo.toNonIndexed():geo.clone(); if(m)g.applyMatrix4(m); if(crease)g=toCreasedNormals(g,crease);
  const n=g.attributes.position.count,c=new THREE.Color(renk),a=new Float32Array(n*3),b=new Float32Array(n*4); for(let i=0;i<n;i++){a.set([c.r,c.g,c.b],i*3);b.set(mat,i*4);}
  const o=new THREE.BufferGeometry(); o.setAttribute('position',g.attributes.position); o.setAttribute('normal',g.attributes.normal); o.setAttribute('uv',g.attributes.uv||new THREE.BufferAttribute(new Float32Array(n*2),2)); o.setAttribute('aCol',new THREE.BufferAttribute(a,3)); o.setAttribute('aMat',new THREE.BufferAttribute(b,4)); this.g.push(o); return this; }
 bitir(){return mergeGeometries(this.g);} }
