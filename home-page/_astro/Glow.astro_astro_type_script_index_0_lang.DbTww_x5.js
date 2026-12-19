var e=matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=`
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m; uniform float a; uniform vec2 b;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return v; }
// Two rounds of warped noise: slow silk.
float silk(vec2 p, float s){ vec2 q=vec2(fbm(p+s*.12),fbm(p+vec2(5.2,1.3)-s*.1)); return fbm(p+2.1*q+vec2(1.7,9.2)+s*.05); }
const vec3 navy=vec3(.012,.07,.22), deep=vec3(0.,.275,.667), azure=vec3(.082,.435,.957), pale=vec3(.52,.73,1.);
float blob(vec2 p, vec2 c, vec2 s){ p=(p-c)/s; return exp(-dot(p,p)); }
// White on top (a = 1): 0 above the prompt box, 1 below it. The change hides behind the box (b: its middle and half its
// height) so every word lies on plain white or on full color; left and right of it the color climbs, in soft waves.
float fall(vec2 p, float w, float f){
  float s=smoothstep(.2*w,.48*w,abs(p.x))*smoothstep(.9,1.4,w);
  float y=p.y-s*(.1+(f-.5)*.5), h=b.y*(1.+s*1.1);
  return 1.-smoothstep(b.x-h,b.x+h,y);
}
`,n={drift:`
  float f=silk(p*vec2(.9,1.15)+vec2(.2,0.),t);
  float lit=blob(p,vec2(-.62*w,-.02),vec2(.5*w,.62))+.85*blob(p,vec2(.1+m.x*.12,-.5),vec2(.8*w,.36))+.3*blob(p,vec2(.55*w,-.1),vec2(.35*w,.4));
  float sides=smoothstep(.16*w,.46*w,abs(p.x));
  lit=clamp(lit*(.45+1.15*f)+(f-.5)*.22,0.,mix(.53,1.35,sides));
  c=mix(navy,deep,smoothstep(.02,.48,lit));
  c=mix(c,azure,smoothstep(.36,.84,lit));
  c=mix(c,pale,smoothstep(.72,1.4,lit)*.75);`},r=document.querySelector(`[data-glow]`),i=r?.parentElement,a=i?.parentElement?.querySelector(`.pb-card`),o=()=>{let e=a.getBoundingClientRect(),t=(e.top+e.bottom)/2-i.getBoundingClientRect().top;return i.style.setProperty(`--at`,`${Math.round(t)}px`),{y:t,half:e.height/2}},s=o;if(i&&a){let e=new ResizeObserver(()=>s());[i,a,a.closest(`.ff-in`)].forEach(t=>e.observe(t))}var c=r?.getContext(`webgl`,{antialias:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(r&&c&&i&&a){let a=(e,t)=>{let n=c.createShader(e);return c.shaderSource(n,t),c.compileShader(n),n},l=c.createProgram();if(c.attachShader(l,a(c.VERTEX_SHADER,`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`)),c.attachShader(l,a(c.FRAGMENT_SHADER,`${t}void main(){ vec2 p=(gl_FragCoord.xy-.5*r)/r.y; float w=r.x/r.y; vec3 c;${n[r.dataset.glow]}
  float k=fall(p,w,f); // white, then pale, then Azure, then the painting
  vec3 d=mix(mix(vec3(1.),vec3(.584,.753,1.),smoothstep(0.,.42,k)),azure,smoothstep(.34,.74,k));
  c=mix(c,mix(d,c,smoothstep(.66,1.,k)),a);
  gl_FragColor=vec4(c+(h(gl_FragCoord.xy+fract(t))-.5)/170.,1.); }`)),c.bindAttribLocation(l,0,`p`),c.linkProgram(l),c.getProgramParameter(l,c.LINK_STATUS)){c.useProgram(l),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0);let[t,n,a,u,d]=[`r`,`t`,`m`,`a`,`b`].map(e=>c.getUniformLocation(l,e)),f=document.documentElement,p={x:0,y:0,tx:0,ty:0},m=0,h=.1,g=+!f.dataset.top,_=()=>{let e=Math.min(.5,720/r.clientWidth);r.width=Math.max(2,Math.round(r.clientWidth*e)),r.height=Math.max(2,Math.round(r.clientHeight*e)),c.viewport(0,0,r.width,r.height);let t=o(),n=r.clientHeight;m=.5-t.y/n,h=t.half/n},v=e=>{c.uniform2f(t,r.width,r.height),c.uniform1f(n,20+e/1e3),c.uniform2f(a,p.x,p.y),c.uniform1f(u,g),c.uniform2f(d,m,h),c.drawArrays(c.TRIANGLES,0,3)};_(),v(0),r.classList.add(`is-on`);let y=!0,b=0;if(new IntersectionObserver(([e])=>y=e.isIntersecting).observe(r),s=()=>{_(),v(b)},e)new MutationObserver(()=>{g=+!f.dataset.top,v(b)}).observe(f,{attributeFilter:[`data-top`]});else{addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(p.tx=e.clientX/innerWidth-.5,p.ty=.5-e.clientY/innerHeight)},{passive:!0});let e=t=>{if(y&&!document.hidden&&t-b>32){b=t;let e=p.tx-p.x,n=p.ty-p.y;Math.abs(e)+Math.abs(n)>.001&&(p.x+=e*.06,p.y+=n*.06,i.style.setProperty(`--mx`,p.x.toFixed(4)),i.style.setProperty(`--my`,p.y.toFixed(4))),g+=(+!f.dataset.top-g)*.12,v(t)}requestAnimationFrame(e)};requestAnimationFrame(e)}}}