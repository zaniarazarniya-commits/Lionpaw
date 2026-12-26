// Raked sand, drawn from a height field and lit by a low sun. One still per call.
const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

const NOISE = `
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
`;

const FS_H = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 res; uniform float dpr; uniform vec4 paw; /* x,y,size,angle */ uniform float pawOn;
uniform float spacing; uniform vec2 depth; /* from, to */ uniform vec4 calm; /* x0,x1 fade, y0,y1 fade */
uniform float vertical; uniform float rings; uniform float pawDepth; uniform float seed;
${NOISE}
float ell(vec2 p, vec2 r){ float k=length(p/r); return (k-1.)*min(r.x,r.y); }
float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
float toe(vec2 p, vec2 c, float a, vec2 r){ return ell(rot(a)*(p-c), r); }
// A lion's paw, about 1 unit wide, y down.
float pawSD(vec2 p){
  float d = toe(p, vec2(-.43,-.10), -.42, vec2(.125,.185));
  d = min(d, toe(p, vec2(-.165,-.375), -.13, vec2(.135,.20)));
  d = min(d, toe(p, vec2(.165,-.375), .13, vec2(.135,.20)));
  d = min(d, toe(p, vec2(.43,-.10), .42, vec2(.125,.185)));
  float b = ell(p-vec2(0.,.10), vec2(.20,.17));
  b = smin(b, ell(p-vec2(-.19,.27), vec2(.155,.145)), .10);
  b = smin(b, ell(p-vec2(.19,.27), vec2(.155,.145)), .10);
  b = smin(b, ell(p-vec2(0.,.30), vec2(.16,.135)), .08);
  return min(d,b);
}
float groove(float t){ // t in line units, rounded crest, narrower trough
  float c=.5+.5*cos(6.28318*t); return pow(c,.62)*2.-1.;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y-gl_FragCoord.y)/dpr;
  vec2 size=res/dpr;
  vec2 w = p + 9.*(vec2(vn(p/210.+seed),vn(p/210.+40.+seed))-.5)*2.;
  float along = vertical>.5 ? p.y/size.y : p.x/size.x;
  float A = mix(depth.x, depth.y, smoothstep(.0,1.,along));
  float line = (vertical>.5 ? w.x : w.y)/spacing;
  float edgeFade = 1.;
  float pd = 1e5; float inside=0.;
  if(pawOn>.5){
    vec2 q = rot(paw.w)*(p-paw.xy)/paw.z;
    pd = pawSD(q)*paw.z;
    vec2 qw = rot(paw.w)*(w-paw.xy);
    float R = length(qw*vec2(1.,1.04)) - paw.z*.66;      // rings follow a near circle round the paw
    float outer = rings*spacing;
    if(R<outer){ line = R/spacing; edgeFade = R<0. ? smoothstep(-spacing*.6,0.,R) : 1.; }
    edgeFade *= smoothstep(0.,spacing*.30,abs(R-outer));
  }
  // where words stand the sand is left smooth
  float cx = calm.y>calm.x ? smoothstep(calm.x,calm.y,p.x) : 1.;
  float cy = calm.w>calm.z ? smoothstep(calm.z,calm.w,p.y) : 1.;
  float hand = mix(.78,1.12,fbm(vec2(p.x/160.,floor(line)*1.7)+seed));
  float amp = A*edgeFade*max(cx*cy, pawOn>.5 && length(p-paw.xy)<paw.z*.66+rings*spacing ? 1. : 0.)*hand;
  float crumble = (fbm(p/7.+seed)-.5)*(.6+.10*amp) + (fbm(p/2.6)-.5)*.55;
  float h = groove(line)*amp + crumble + (fbm(p/120.+seed*2.)-.5)*5.;
  if(pawOn>.5){
    float wall = smoothstep(4.,-9.,pd);
    float floorTex = (fbm(p/9.)-.5)*1.6 + (fbm(p/2.6)-.5)*.6;
    float dish = -pawDepth*(.82+.18*smoothstep(0.,-40.,pd));
    h = mix(h, dish+floorTex, wall);
    h += pawDepth*.34*exp(-pow((pd-9.)/8.,2.))*(.75+.5*fbm(p/22.));
  }
  h += (hash(floor(gl_FragCoord.xy/max(1.,dpr*.8)))-.5)*.62;
  o = vec4(h,0.,0.,1.);
}`;

const FS_L = `#version 300 es
precision highp float; out vec4 o; uniform sampler2D H; uniform vec2 res; uniform float dpr; uniform vec3 sun; uniform vec3 tint; uniform float uSun; uniform float uSky;
${NOISE}
float H_(vec2 c){ return texelFetch(H, ivec2(clamp(c,vec2(0.),res-1.)),0).r; }
void main(){
  vec2 c=gl_FragCoord.xy; float h=H_(c);
  float e=max(1.,floor(dpr));
  vec2 g=vec2(H_(c+vec2(e,0.))-H_(c-vec2(e,0.)),H_(c+vec2(0.,e))-H_(c-vec2(0.,e)))/(2.*e/dpr);
  vec3 n=normalize(vec3(-g,1.));
  vec3 l=normalize(sun);
  float lit=1.; vec2 dir=normalize(l.xy); float slope=l.z/length(l.xy);
  float jit=hash(c)*.8;
  for(int i=1;i<=44;i++){ float s=(float(i)+jit)*1.25; float hh=H_(c+dir*s*dpr); float ray=h+s*slope; lit=min(lit, 1.-smoothstep(-.6,2.6,hh-ray)); if(lit<.01)break; }
  float occ=0.; for(int i=0;i<6;i++){ float a=float(i)*1.047+.4; vec2 d=vec2(cos(a),sin(a)); occ+=max(0.,H_(c+d*9.*dpr)-h)/9.; }
  float ao=1./(1.+occ*.34);
  float diff=max(0.,dot(n,l));
  float g1=hash(floor(c/max(1.,dpr*.9))+3.); float g2=vn(c/dpr/90.);
  vec3 alb=tint*(.93+.12*g2)*(.90+.18*g1);
  alb=mix(alb, tint*.52, step(.975,g1)*.55); alb=mix(alb, vec3(1.), step(g1,.02)*.30);
  vec3 col=alb*(vec3(1.10,1.03,.93)*diff*lit*uSun + vec3(.70,.68,.67)*ao*uSky);
  col=col/(1.+col*.16);
  o=vec4(col,1.);
}`;

window.drawSand = function(cv, opt){
  const r=cv.getBoundingClientRect(); const dpr=opt.dpr||window.devicePixelRatio||1;
  cv.width=Math.round(r.width*dpr); cv.height=Math.round(r.height*dpr);
  const gl=cv.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false}); if(!gl) throw new Error('no webgl2');
  if(!gl.getExtension('EXT_color_buffer_float')) throw new Error('no float');
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const prog=fs=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p};
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const W=cv.width,Hh=cv.height;
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,W,Hh,0,gl.RED,gl.FLOAT,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  gl.viewport(0,0,W,Hh);
  const o=Object.assign({spacing:26,depth:[6,6],calm:[0,0,0,0],vertical:0,rings:6,pawDepth:15,seed:3,light:1.05,sky:.86,sun:[-.62,.88,.62],tint:[.84,.785,.70],paw:null},opt);
  const p1=prog(FS_H);gl.useProgram(p1);const u=n=>gl.getUniformLocation(p1,n);
  gl.uniform2f(u('res'),W,Hh);gl.uniform1f(u('dpr'),dpr);gl.uniform1f(u('pawOn'),o.paw?1:0);gl.uniform4fv(u('paw'),o.paw||[0,0,1,0]);
  gl.uniform1f(u('spacing'),o.spacing);gl.uniform2fv(u('depth'),o.depth);gl.uniform4fv(u('calm'),o.calm);gl.uniform1f(u('vertical'),o.vertical);
  gl.uniform1f(u('rings'),o.rings);gl.uniform1f(u('pawDepth'),o.pawDepth);gl.uniform1f(u('seed'),o.seed);
  gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const p2=prog(FS_L);gl.useProgram(p2);const v=n=>gl.getUniformLocation(p2,n);
  gl.uniform2f(v('res'),W,Hh);gl.uniform1f(v('dpr'),dpr);gl.uniform3fv(v('sun'),o.sun);gl.uniform3fv(v('tint'),o.tint);gl.uniform1f(v('uSun'),o.light);gl.uniform1f(v('uSky'),o.sky);
  gl.drawArrays(gl.TRIANGLES,0,3);
};
