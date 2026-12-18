/* Original procedural 3D teaching character. No external models or libraries. */
(function(){
'use strict';
const scenes=new WeakMap();
const colors={suit:[.095,.145,.19],lapel:[.16,.23,.28],shirt:[.96,.94,.87],gold:[.68,.49,.20],skin:[.70,.45,.29],skinLight:[.78,.52,.36],hair:[.075,.055,.043],eye:[.08,.055,.04],white:[.98,.96,.92],shoe:[.055,.045,.035],book:[.20,.33,.29]};
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function makeTeacher(){
 const out=[];const tri=(a,b,c,col)=>{for(const v of [a,b,c])out.push(...v[0],...v[1],...col)};
 function ellipse(c,r,col,rot=0,lat=14,lon=20){
  const co=Math.cos(rot),si=Math.sin(rot),rotZ=p=>[p[0]*co-p[1]*si,p[0]*si+p[1]*co,p[2]];
  function point(i,j){let p=Math.PI*i/lat,t=2*Math.PI*j/lon,n=[Math.sin(p)*Math.cos(t),Math.cos(p),Math.sin(p)*Math.sin(t)];return[add(c,rotZ(n.map((v,k)=>v*r[k]))),unit(rotZ(n.map((v,k)=>v/r[k])))]}
  for(let i=0;i<lat;i++)for(let j=0;j<lon;j++){let a=point(i,j),b=point(i+1,j),d=point(i,j+1),e=point(i+1,j+1);tri(a,b,d,col);tri(d,b,e,col)}
 }
 function tube(a,b,r1,r2,col,n=16){
  const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[2])<.9?[0,0,1]:[0,1,0])),v=cross(axis,u);
  const ring=(p,r,i)=>{let t=i*Math.PI*2/n,rad=add(mul(u,Math.cos(t)),mul(v,Math.sin(t)));return[add(p,mul(rad,r)),rad]};
  for(let i=0;i<n;i++){let p=ring(a,r1,i),q=ring(a,r1,i+1),r=ring(b,r2,i),s=ring(b,r2,i+1);tri(p,r,q,col);tri(q,r,s,col);tri([a,mul(axis,-1)],p,q,col);tri([b,axis],s,r,col)}
 }
 function box(c,r,col){let v=[];for(let i=0;i<8;i++)v.push(c.map((x,k)=>x+((i>>k)&1?1:-1)*r[k]));for(let [ids,n] of [[[0,4,6,2],[-1,0,0]],[[1,3,7,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[2,6,7,3],[0,1,0]],[[0,2,3,1],[0,0,-1]],[[4,5,7,6],[0,0,1]]]){let [a,b,d,e]=ids.map(i=>[v[i],n]);tri(a,b,d,col);tri(a,d,e,col)}}
 const {suit,lapel,shirt,gold,skin,skinLight,hair,eye,white,shoe,book}=colors;
 // Trousers, shoes, torso and articulated teaching pose.
 for(let side of [-1,1]){
  const x=side*.19; tube([x,1.40,0],[x+side*.04,.64,.015],.21,.15,suit);tube([x+side*.04,.66,.015],[x+side*.10,.14,.03],.15,.12,suit);ellipse([x+side*.10,.12,.15],[.155,.105,.29],shoe);
 }
 ellipse([0,1.45,0],[.38,.28,.24],suit);ellipse([0,2.00,0],[.46,.64,.27],suit);ellipse([0,2.35,0],[.51,.31,.28],suit);
 ellipse([0,2.33,.245],[.20,.28,.055],shirt);ellipse([0,2.14,.274],[.040,.23,.028],gold);ellipse([0,2.39,.292],[.064,.055,.032],gold);
 ellipse([-.19,2.33,.251],[.086,.28,.052],lapel,-.42);ellipse([.19,2.33,.251],[.086,.28,.052],lapel,.42);
 for(let y of [1.86,1.65])ellipse([.01,y,.275],[.027,.027,.015],gold,0,8,10);
 tube([0,2.49,0],[0,2.72,0],.13,.145,skin);
 // Right teaching arm and pointer.
 ellipse([.43,2.40,0],[.19,.22,.19],suit);tube([.43,2.43,0],[.83,2.35,.07],.16,.135,suit);ellipse([.83,2.35,.07],[.135,.135,.135],suit);tube([.83,2.35,.07],[1.16,2.65,.13],.13,.095,suit);tube([1.13,2.63,.13],[1.22,2.72,.14],.10,.09,shirt);ellipse([1.28,2.75,.15],[.12,.09,.095],skinLight,.55);tube([1.26,2.74,.16],[1.85,3.05,.18],.022,.014,gold,8);
 // Left arm and book.
 ellipse([-.43,2.38,0],[.19,.22,.19],suit);tube([-.45,2.35,0],[-.58,1.85,.04],.16,.13,suit);ellipse([-.58,1.85,.04],[.14,.14,.14],suit);tube([-.58,1.85,.04],[-.32,1.80,.30],.13,.10,suit);tube([-.34,1.80,.28],[-.26,1.80,.32],.10,.09,shirt);ellipse([-.20,1.80,.36],[.12,.085,.09],skinLight);box([-.14,1.87,.43],[.23,.16,.047],book);box([-.14,1.87,.479],[.20,.135,.012],gold);
 // Head, hair and readable facial features. A fictional stylised adult educator.
 ellipse([0,2.96,0],[.285,.355,.245],skinLight);
 ellipse([-.28,2.96,0],[.065,.10,.066],skin);ellipse([.28,2.96,0],[.065,.10,.066],skin);
 ellipse([0,3.18,-.045],[.29,.17,.25],hair);ellipse([-.17,3.12,-.064],[.13,.19,.16],hair,-.2);ellipse([.17,3.12,-.064],[.13,.19,.16],hair,.2);ellipse([-.065,3.245,.02],[.22,.095,.20],hair,-.16);
 ellipse([0,2.95,.245],[.050,.075,.064],skin);
 for(const x of [-.105,.105]){ellipse([x,3.02,.220],[.074,.041,.023],white,0,8,12);ellipse([x,3.018,.242],[.027,.030,.016],eye,0,8,12);ellipse([x+.006,3.027,.257],[.007,.007,.006],white,0,6,8);ellipse([x,3.081,.218],[.075,.012,.022],hair,0,8,12)}
 // Interconnected spectacles with subtle rims, and a calm expression.
 for(const x of [-.105,.105]){for(let i=0;i<18;i++){let a=i*Math.PI*2/18,b=(i+1)*Math.PI*2/18;tube([x+.081*Math.cos(a),3.02+.057*Math.sin(a),.258],[x+.081*Math.cos(b),3.02+.057*Math.sin(b),.258],.009,.009,shoe,5)}}
 tube([-.024,3.035,.258],[.024,3.035,.258],.009,.009,shoe,6);
 ellipse([0,2.83,.223],[.085,.012,.015],[.40,.21,.16],0,8,14);
 return new Float32Array(out);
}
const mesh=makeTeacher();
const vs='attribute vec3 p;attribute vec3 n;attribute vec3 c;uniform float yaw;uniform float pitch;uniform float aspect;uniform float scale;varying vec3 color;void main(){float a=cos(yaw),b=sin(yaw),d=cos(pitch),e=sin(pitch);mat3 Y=mat3(a,0.,-b,0.,1.,0.,b,0.,a);mat3 X=mat3(1.,0.,0.,0.,d,e,0.,-e,d);vec3 q=X*Y*(p-vec3(.25,1.65,0.));vec3 normal=normalize(X*Y*n);float diffuse=max(dot(normal,normalize(vec3(-.45,.8,1.))),0.);float edge=max(dot(normal,normalize(vec3(.8,.2,-.7))),0.);color=c*(.50+.55*diffuse)+vec3(.12,.09,.045)*edge;gl_Position=vec4(q.x*scale/aspect,q.y*scale,-q.z*.20,1.);}';
const fs='precision mediump float;varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}';
function start(stage){
 const canvas=stage.querySelector('canvas');if(!canvas||scenes.has(stage))return;
 const fallback=stage.querySelector('.teacher-fallback');
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
 if(!gl){if(fallback)fallback.hidden=false;canvas.hidden=true;return}
 function shader(kind,src){const g=gl.createShader(kind);gl.shaderSource(g,src);gl.compileShader(g);if(!gl.getShaderParameter(g,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(g));return g}
 let program,buffer;
 try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);for(let [name,offset] of [['p',0],['n',12],['c',24]]){let loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,offset)}gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)}catch(err){console.warn('3D teacher unavailable',err);if(fallback)fallback.hidden=false;canvas.hidden=true;return}
 const u={};for(let n of ['yaw','pitch','aspect','scale'])u[n]=gl.getUniformLocation(program,n);
 let targetYaw=-.12,targetPitch=0,ry=-.12,rx=0,frame=0,vis=true,stopped=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function resize(){const rect=canvas.getBoundingClientRect(),ratio=Math.min(window.devicePixelRatio||1,1.75);if(!rect.width||!rect.height)return false;let w=Math.max(1,Math.round(rect.width*ratio)),h=Math.max(1,Math.round(rect.height*ratio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);return true}
 function render(){frame=0;if(stopped||!stage.isConnected){stop();return}if(!vis||!resize())return;ry+= (targetYaw-ry)*.10;rx+=(targetPitch-rx)*.10;if(reduced){ry=targetYaw;rx=targetPitch;}gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(u.yaw,ry);gl.uniform1f(u.pitch,rx);let a=canvas.width/canvas.height;gl.uniform1f(u.aspect,a);gl.uniform1f(u.scale,Math.min(.54,a*.71));gl.drawArrays(gl.TRIANGLES,0,mesh.length/9);if(Math.abs(ry-targetYaw)+Math.abs(rx-targetPitch)>.002)queue()}
 function queue(){if(!frame&&!stopped)frame=requestAnimationFrame(render)}
 function move(e){if(reduced)return;const r=stage.getBoundingClientRect();targetYaw=((e.clientX-r.left)/r.width-.5)*.90;targetPitch=((e.clientY-r.top)/r.height-.5)*.30;queue()}
 function reset(){targetYaw=-.12;targetPitch=0;queue()}
 const ro=new ResizeObserver(queue);ro.observe(canvas);
 const io=new IntersectionObserver(x=>{vis=x[0].isIntersecting;if(vis)queue()},{threshold:.01});io.observe(stage);
 function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',reset);gl.deleteBuffer(buffer);gl.deleteProgram(program);scenes.delete(stage)}
 stage.addEventListener('pointermove',move,{passive:true});stage.addEventListener('pointerleave',reset);canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();canvas.hidden=true;if(fallback)fallback.hidden=false},{once:true});
 scenes.set(stage,{stop});queue();
}
window.GDGSClassroom3D={mount(root=document){root.querySelectorAll('.gdgs-3d-classroom').forEach(start)},dispose(root=document){root.querySelectorAll('.gdgs-3d-classroom').forEach(el=>scenes.get(el)?.stop())},vertexCount:mesh.length/9};
})();
