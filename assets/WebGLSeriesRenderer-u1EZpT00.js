var bt=Object.defineProperty;var wt=(s,t,i)=>t in s?bt(s,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):s[t]=i;var f=(s,t,i)=>wt(s,typeof t!="symbol"?t+"":t,i);import{aE as kt,aF as St,aG as Rt,aH as Ct,aI as At,aJ as Mt,aK as Et,aL as Tt}from"./app.js";var K=(s,t)=>s.time===t.time&&s.open===t.open&&s.high===t.high&&s.low===t.low&&s.close===t.close&&s.volume===t.volume,J=class{constructor(){f(this,"buffer",new Float32Array);f(this,"count",0);f(this,"basePrice",0);f(this,"samples",[]);f(this,"last",null);f(this,"source",null);f(this,"revision")}get values(){return this.buffer}get length(){return this.count}get base(){return this.basePrice}sync(t,i){let e=t.length;if(e===0)return this.reset(),{full:!0,from:0,to:0};let r=this.count,o=t===this.source&&i===this.revision&&r>0&&e>=r&&this.samples.every(({index:n,bar:a})=>K(t[n],a));if(this.revision=i,!o)return this.basePrice=t[e-1].close,this.ensure(e),this.write(t,0,e),this.remember(t),{full:!0,from:0,to:e};let l=this.last!==null&&K(t[r-1],this.last)?r:r-1;return e>this.buffer.length/6?(this.ensure(e),this.write(t,0,e),this.remember(t),{full:!0,from:0,to:e}):(this.write(t,l,e),this.remember(t),{full:!1,from:l,to:e})}reset(){this.count=0,this.samples=[],this.last=null,this.source=null,this.revision=void 0}ensure(t){t*6<=this.buffer.length||(this.buffer=new Float32Array(Math.max(t+1024,Math.ceil(t*1.25))*6))}write(t,i,e){let r=this.buffer,o=this.basePrice;for(let l=i;l<e;l++){let n=t[l],a=l*6;r[a]=n.open-o,r[a+1]=n.high-o,r[a+2]=n.low-o,r[a+3]=n.close-o,r[a+4]=n.volume,r[a+5]=+(n.close>=n.open)}this.count=e}remember(t){let i=t.length,e=i-1,r=new Set;if(e>0)for(let o=0;o<16;o++)r.add(Math.min(e-1,Math.round(o*(e-1)/15)));this.samples=[...r].map(o=>({index:o,bar:{...t[o]}})),this.last={...t[i-1]},this.source=t}},$=new Map,C;function D(s,t){return s.endsWith("%")?parseFloat(s)/100:parseFloat(s)/t}function ct(s){let t=s.trim();if(t.toLowerCase()==="transparent")return[0,0,0,0];let i=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(t);if(i){let r=i[1];r.length<=4&&(r=[...r].map(l=>l+l).join(""));let o=l=>parseInt(r.slice(l,l+2),16)/255;return[o(0),o(2),o(4),r.length===8?o(6):1]}let e=/^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i.exec(t);return e?[D(e[1],255),D(e[2],255),D(e[3],255),e[4]===void 0?1:D(e[4],1)]:null}function Bt(){if(C!==void 0)return C;try{C=typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1).getContext("2d"):typeof document<"u"?document.createElement("canvas").getContext("2d"):null}catch{C=null}return C}function Ft(s){let t=Bt();if(!t)return null;t.fillStyle="#000",t.fillStyle=s;let i=String(t.fillStyle);if(t.fillStyle="#fff",t.fillStyle=s,String(t.fillStyle)!==i)return null;let e=ct(i);if(e)return e;t.clearRect(0,0,1,1),t.fillRect(0,0,1,1);let r=t.getImageData(0,0,1,1).data;return[r[0]/255,r[1]/255,r[2]/255,r[3]/255]}var P=new Set;function j(s){let t=$.get(s);if(t)return t;if(P.has(s))return null;let i=ct(s)??Ft(s);return $.size>256&&$.clear(),P.size>256&&P.clear(),i?$.set(s,i):P.add(s),i}function y(s){return j(s)??[0,0,0,0]}function k([s,t,i,e]){return[s*e,t*e,i*e,e]}function $t(s,t){let{min:i,max:e}=s.priceRange,{y:r,height:o}=s.chartRect,l=+(s.invertScale===!0),n={log:0,invert:l,yA:r+o/2,yB:0,logOffset:0,min:1,logFloor:0,logK:0,top:r,bottom:r+o};if(s.logScale&&i>0&&e>0){let c=Math.log(e)-Math.log(i);return c===0?n:{...n,log:1,logOffset:t-i,min:i,logFloor:2**-52/i,logK:o/c}}let a=e-i;if(a===0)return n;let h=o/a;return l?{...n,yA:r+(t-i)*h,yB:h}:{...n,yA:r+(e-t)*h,yB:-h}}var Dt=class{constructor(t){this.gl=t}program(t,i,e){let r=this.gl,o=(u,p)=>{let d=r.createShader(u);if(!d)throw Error("WebGL: no shader");if(r.shaderSource(d,p),r.compileShader(d),!r.getShaderParameter(d,r.COMPILE_STATUS)){let v=r.getShaderInfoLog(d);throw r.deleteShader(d),Error(`WebGL shader: ${v}`)}return d},l=o(r.VERTEX_SHADER,t),n=o(r.FRAGMENT_SHADER,i),a=r.createProgram();if(!a)throw Error("WebGL: no program");if(r.attachShader(a,l),r.attachShader(a,n),r.linkProgram(a),r.deleteShader(l),r.deleteShader(n),!r.getProgramParameter(a,r.LINK_STATUS))throw Error(`WebGL program: ${r.getProgramInfoLog(a)}`);let h=r.createVertexArray();if(!h)throw Error("WebGL: no vertex array");let c=new Map;for(let u of e)c.set(u,r.getAttribLocation(a,u));return{program:a,vao:h,uniforms:new Map,attribs:c}}buffer(){let t=this.gl.createBuffer();if(!t)throw Error("WebGL: no buffer");return t}use(t){return this.gl.useProgram(t.program),this.gl.bindVertexArray(t.vao),t}attrib(t,i,e,r,o,l=1){let n=t.attribs.get(i);if(n===void 0||n<0)return;let a=this.gl;a.enableVertexAttribArray(n),a.vertexAttribPointer(n,e,a.FLOAT,!1,r,o),a.vertexAttribDivisor(n,l)}int(t,i,e){this.gl.uniform1i(this.loc(t,i),e)}float(t,i,e){this.gl.uniform1f(this.loc(t,i),e)}vec2(t,i,e,r){this.gl.uniform2f(this.loc(t,i),e,r)}vec4(t,i,e){this.gl.uniform4f(this.loc(t,i),e[0],e[1],e[2],e[3])}loc(t,i){return t.uniforms.has(i)||t.uniforms.set(i,this.gl.getUniformLocation(t.program,i)),t.uniforms.get(i)??null}deleteProgram(t){this.gl.deleteVertexArray(t.vao),this.gl.deleteProgram(t.program)}scissor(t,i,e,r,o,l){let n=Math.max(0,Math.floor(t)),a=Math.max(0,Math.floor(i)),h=Math.min(o,Math.ceil(e)),c=Math.min(l,Math.ceil(r));if(!(h>n&&c>a))return!1;let u=this.gl;return u.enable(u.SCISSOR_TEST),u.scissor(n,l-c,h-n,c-a),!0}},R=`#version 300 es
precision highp float;
uniform vec2 u_canvas;
uniform vec4 u_clip;

vec4 toClip(vec2 dev) {
  return vec4(dev.x / u_canvas.x * 2.0 - 1.0, 1.0 - dev.y / u_canvas.y * 2.0, 0.0, 1.0);
}
`,H=`
vec2 corner(int k) {
  if (k == 0) return vec2(0.0, 0.0);
  if (k == 1 || k == 4) return vec2(1.0, 0.0);
  if (k == 2 || k == 3) return vec2(0.0, 1.0);
  return vec2(1.0, 1.0);
}
const vec4 NOWHERE = vec4(-2.0, -2.0, 0.0, 1.0);
`,q=`
// This fragment's pixel centre in device pixels, y down.
vec2 pixelCentre() { return vec2(gl_FragCoord.x, u_canvas.y - gl_FragCoord.y); }

// The share of the pixel centred at p inside the clip.
float clipCoverage(vec2 p) {
  vec2 lo = p - 0.5;
  vec2 c = clamp(min(lo + 1.0, u_clip.zw) - max(lo, u_clip.xy), 0.0, 1.0);
  return c.x * c.y;
}
`,Pt=`${R}${H}
uniform float u_hw;
in vec4 a_p0;
in vec4 a_p1;
in vec4 a_p2;
in vec4 a_p3;
in vec4 a_p4;
in vec4 a_p5;
flat out vec4 v_p0;
flat out vec4 v_p1;
flat out vec4 v_p2;
flat out vec4 v_p3;
flat out vec4 v_p4;
flat out vec4 v_p5;

void main() {
  v_p0 = a_p0; v_p1 = a_p1; v_p2 = a_p2; v_p3 = a_p3; v_p4 = a_p4; v_p5 = a_p5;
  if (a_p2.z < 0.5 || a_p3.z < 0.5) { gl_Position = NOWHERE; return; }
  vec2 a = a_p2.xy;
  vec2 b = a_p3.xy;
  vec2 d = b - a;
  float len = length(d);
  vec2 dir = len > 0.0 ? d / len : vec2(1.0, 0.0);
  vec2 n = vec2(-dir.y, dir.x);
  float m = u_hw + 1.0;
  vec2 cr = corner(gl_VertexID % 6);
  vec2 pos = mix(a - dir * m, b + dir * m, cr.x) + n * mix(-m, m, cr.y);
  gl_Position = toClip(pos);
}
`,It=`${R}${q}
uniform vec4 u_color;
uniform float u_hw;
uniform int u_cap;
uniform vec4 u_dash;
flat in vec4 v_p0;
flat in vec4 v_p1;
flat in vec4 v_p2;
flat in vec4 v_p3;
flat in vec4 v_p4;
flat in vec4 v_p5;
out vec4 outColor;

float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float l2 = dot(ab, ab);
  float t = l2 > 0.0 ? clamp(dot(p - a, ab) / l2, 0.0, 1.0) : 0.0;
  return length(p - a - t * ab);
}

bool joined(vec4 a, vec4 b) { return a.z > -0.5 && b.z > -0.5; }

// The share of a pixel at distance d from the centre line inside a line hw either side.
float across(float d) { return clamp(min(u_hw, d + 0.5) - max(-u_hw, d - 0.5), 0.0, 1.0); }

// The share of [s - 0.5, s + 0.5] inside [lo, hi].
float span(float s, float lo, float hi) { return clamp(min(s + 0.5, hi) - max(s - 0.5, lo), 0.0, 1.0); }

// The share of [s - 0.5, s + 0.5] on a dash.
float onDash(float s) {
  float period = u_dash.x + u_dash.y + u_dash.z + u_dash.w;
  float base = s - mod(s, period);
  float on = 0.0;
  for (int k = -1; k <= 1; k++) {
    float p0 = base + float(k) * period;
    on += span(s, p0, p0 + u_dash.x);
    on += span(s, p0 + u_dash.x + u_dash.y, p0 + u_dash.x + u_dash.y + u_dash.z);
  }
  return min(on, 1.0);
}

void main() {
  vec2 p = pixelCentre();
  float clipCov = clipCoverage(p);
  if (clipCov <= 0.0) discard;
  vec2 a = v_p2.xy;
  vec2 b = v_p3.xy;
  vec2 ab = b - a;
  float len = length(ab);
  vec2 dir = len > 0.0 ? ab / len : vec2(1.0, 0.0);
  float along = dot(p - a, dir);
  float perp = abs(dot(p - a, vec2(-dir.y, dir.x)));
  bool startEnd = v_p1.z < -0.5;
  bool finalEnd = v_p4.z < -0.5;

  float cov;
  if (u_dash.x + u_dash.y > 0.0) {
    cov = across(perp) * onDash(v_p2.w + along) * span(along, 0.0, len);
  } else {
    float self = segDist(p, a, b);
    float nearest = self;
    if (joined(v_p0, v_p1)) { float d = segDist(p, v_p0.xy, v_p1.xy); if (d <= self) discard; nearest = min(nearest, d); }
    if (joined(v_p1, v_p2)) { float d = segDist(p, v_p1.xy, v_p2.xy); if (d <= self) discard; nearest = min(nearest, d); }
    if (joined(v_p3, v_p4)) { float d = segDist(p, v_p3.xy, v_p4.xy); if (d < self) discard; nearest = min(nearest, d); }
    if (joined(v_p4, v_p5)) { float d = segDist(p, v_p4.xy, v_p5.xy); if (d < self) discard; nearest = min(nearest, d); }
    cov = across(nearest);
    // Past an end of the line: its cap, square-ended (butt or square) or round.
    float before = startEnd ? -along : -1e9;
    float after = finalEnd ? along - len : -1e9;
    if (u_cap != 1 && (before > -0.5 || after > -0.5)) {
      float reach = u_cap == 2 ? u_hw : 0.0;
      float lo = startEnd ? -reach : -1e9;
      float hi = finalEnd ? len + reach : 1e9;
      cov = across(perp) * span(along, lo, hi);
    }
  }
  if (cov <= 0.0) discard;
  outColor = u_color * (cov * clipCov);
}
`,Lt=`${R}${H}
in vec2 a_x;
in vec4 a_ab;
in vec2 a_ends;
flat out vec2 v_x;
flat out vec4 v_ab;
flat out vec2 v_ends;

void main() {
  v_x = a_x;
  v_ab = a_ab;
  v_ends = a_ends;
  float lo = min(min(a_ab.x, a_ab.y), min(a_ab.z, a_ab.w));
  float hi = max(max(a_ab.x, a_ab.y), max(a_ab.z, a_ab.w));
  vec2 cr = corner(gl_VertexID % 6);
  gl_Position = toClip(mix(vec2(floor(a_x.x), floor(lo) - 1.0), vec2(ceil(a_x.y), ceil(hi) + 1.0), cr));
}
`,Nt=`${R}${q}
uniform int u_kind;
uniform vec4 u_color;
uniform vec4 u_line;
uniform vec4 u_offsets;
uniform int u_stops;
uniform vec4 u_stop0;
uniform vec4 u_stop1;
uniform vec4 u_stop2;
uniform vec4 u_stop3;
flat in vec2 v_x;
flat in vec4 v_ab;
flat in vec2 v_ends;
out vec4 outColor;

vec4 stopColor(int i) {
  if (i == 0) return u_stop0;
  if (i == 1) return u_stop1;
  if (i == 2) return u_stop2;
  return u_stop3;
}

vec4 gradient(vec2 p) {
  vec2 g = u_line.zw - u_line.xy;
  float l2 = dot(g, g);
  // A gradient of no length paints nothing.
  if (l2 <= 0.0) return vec4(0.0);
  float t = dot(p - u_line.xy, g) / l2;
  vec4 c = stopColor(0);
  for (int i = 1; i < 4; i++) {
    if (i >= u_stops) break;
    float o0 = u_offsets[i - 1];
    float o1 = u_offsets[i];
    if (t >= o1) c = stopColor(i);
    else if (t > o0) { c = mix(stopColor(i - 1), stopColor(i), (t - o0) / max(o1 - o0, 1e-6)); break; }
    else break;
  }
  return vec4(c.rgb * c.a, c.a);
}

void main() {
  vec2 p = pixelCentre();
  float x0 = v_x.x;
  float x1 = v_x.y;
  float left = v_ends.x > 0.5 ? clamp(p.x + 0.5 - x0, 0.0, 1.0) : (p.x >= x0 ? 1.0 : 0.0);
  float right = v_ends.y > 0.5 ? clamp(x1 - (p.x - 0.5), 0.0, 1.0) : (p.x < x1 ? 1.0 : 0.0);
  float along = v_ends.x > 0.5 && v_ends.y > 0.5
    ? clamp(min(p.x + 0.5, x1) - max(p.x - 0.5, x0), 0.0, 1.0)
    : min(left, right);
  float t = clamp((clamp(p.x, x0, x1) - x0) / max(x1 - x0, 1e-6), 0.0, 1.0);
  float ya = mix(v_ab.x, v_ab.y, t);
  float yb = mix(v_ab.z, v_ab.w, t);
  float across = clamp(min(p.y + 0.5, max(ya, yb)) - max(p.y - 0.5, min(ya, yb)), 0.0, 1.0);
  float cov = along * across * clipCoverage(p);
  if (cov <= 0.0) discard;
  vec4 color = u_kind == 1 ? gradient(p) : u_color;
  outColor = color * cov;
}
`,Ot=`${R}${H}
in vec3 a_disc;
in vec4 a_color;
flat out vec3 v_disc;
flat out vec4 v_color;
void main() {
  v_disc = a_disc;
  v_color = a_color;
  float m = a_disc.z + 1.0;
  gl_Position = toClip(mix(a_disc.xy - m, a_disc.xy + m, corner(gl_VertexID % 6)));
}
`,Wt=`${R}${q}
flat in vec3 v_disc;
flat in vec4 v_color;
out vec4 outColor;
void main() {
  vec2 p = pixelCentre();
  float cov = clamp(v_disc.z + 0.5 - length(p - v_disc.xy), 0.0, 1.0) * clipCoverage(p);
  if (cov <= 0.0) discard;
  outColor = v_color * cov;
}
`,ut=4,X=ut*4,W=32,ft=7,Q=ft*4,zt=class{constructor(s){f(this,"stroke");f(this,"span");f(this,"disc");f(this,"buffer");this.kit=s,this.stroke=s.program(Pt,It,["a_p0","a_p1","a_p2","a_p3","a_p4","a_p5"]),this.span=s.program(Lt,Nt,["a_x","a_ab","a_ends"]),this.disc=s.program(Ot,Wt,["a_disc","a_color"]),this.buffer=s.buffer()}draw(s,t,i,e){var o;let r=this.kit.gl;r.enable(r.BLEND);for(let l=0;l<s.length;l++){let n=s[l];if(r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.disable(r.SCISSOR_TEST),n.type==="rects"){let a=[n.values];for(;((o=s[l+1])==null?void 0:o.type)==="rects";)a.push(s[++l].values);this.drawRects(a,e)}else n.type==="stroke"?this.drawStroke(n,t,i):n.type==="fill"?this.drawFill(n,t,i):this.drawDiscs(n.values,n.clip,t,i)}r.disable(r.SCISSOR_TEST)}destroy(){for(let s of[this.stroke,this.span,this.disc])this.kit.deleteProgram(s);this.kit.gl.deleteBuffer(this.buffer)}upload(s){let t=this.kit.gl;t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.bufferData(t.ARRAY_BUFFER,s,t.STREAM_DRAW)}common(s,t,i,e){let r=this.kit;return r.scissor(t.x0,t.y0,t.x1,t.y1,i,e)?(r.use(s),r.vec2(s,"u_canvas",i,e),r.vec4(s,"u_clip",[t.x0,t.y0,Math.min(t.x1,i),Math.min(t.y1,e)]),!0):!1}drawRects(s,t){let i=0;for(let o of s)i+=o.length/8;let e=new Float32Array(i*10),r=0;for(let o of s)for(let l=0;l<o.length;l+=8,r++)for(let n=0;n<8;n++)e[r*10+n]=o[l+n];t(e,i)}drawStroke(s,t,i){let e=this.stroke;if(!this.common(e,s.clip,t,i))return;let r=this.kit;r.vec4(e,"u_color",s.color),r.float(e,"u_hw",s.width/2),r.int(e,"u_cap",s.cap),r.vec4(e,"u_dash",s.dash??[0,0,0,0]),this.upload(new Float32Array(s.points));for(let l=0;l<6;l++)r.attrib(e,`a_p${l}`,4,X,l*X);let o=s.points.length/ut-5;o>0&&r.gl.drawArraysInstanced(r.gl.TRIANGLES,0,6,o)}drawFill(s,t,i){let e=this.kit,r=s.bounds;if(!e.scissor(r.x0,r.y0,r.x1,r.y1,t,i))return;let o=e.use(this.span);e.vec2(o,"u_canvas",t,i),e.vec4(o,"u_clip",[s.clip.x0,s.clip.y0,Math.min(s.clip.x1,t),Math.min(s.clip.y1,i)]),this.upload(new Float32Array(s.spans)),e.attrib(o,"a_x",2,W,0),e.attrib(o,"a_ab",4,W,8),e.attrib(o,"a_ends",2,W,24),this.paint(o,s.paint),e.gl.drawArraysInstanced(e.gl.TRIANGLES,0,6,s.spans.length/8)}paint(s,t){let i=this.kit;if(t.kind==="solid"){i.int(s,"u_kind",0),i.vec4(s,"u_color",t.color);return}i.int(s,"u_kind",1),i.vec4(s,"u_line",[t.x0,t.y0,t.x1,t.y1]);let e=[0,0,0,0];t.stops.forEach((r,o)=>{e[o]=r.offset}),i.vec4(s,"u_offsets",e),i.int(s,"u_stops",t.stops.length);for(let r=0;r<4;r++)i.vec4(s,`u_stop${r}`,(t.stops[r]??t.stops[t.stops.length-1]).color)}drawDiscs(s,t,i,e){let r=this.disc;this.common(r,t,i,e)&&(this.upload(new Float32Array(s)),this.kit.attrib(r,"a_disc",3,Q,0),this.kit.attrib(r,"a_color",4,Q,12),this.kit.gl.drawArraysInstanced(this.kit.gl.TRIANGLES,0,6,s.length/ft))}};function Ut(s){let t=s.length/2;if(t<3)return[];let i=0,e=0;for(let l=1;l<t;l++)s[2*l]<s[2*i]&&(i=l),s[2*l]>s[2*e]&&(e=l);if(s[2*i]===s[2*e])return[];let r=tt(s,i,e,1,t),o=tt(s,i,e,-1,t);return!r||!o?null:Yt(r,o)}function Z(s){let t=0,i=s.length/2;for(let e=0;e<i;e++){let r=(e+1)%i;t+=s[2*e]*s[2*r+1]-s[2*r]*s[2*e+1]}return t/2}function tt(s,t,i,e,r){let o=[s[2*t],s[2*t+1]];for(let l=t;l!==i;){if(l=(l+e+r)%r,s[2*l]<o[o.length-2])return null;o.push(s[2*l],s[2*l+1])}return o}var et=class{constructor(t){f(this,"i",0);this.c=t}at(t,i){let e=this.c;for(;this.i+5<e.length&&(e[this.i+2]<i||e[this.i+2]===e[this.i]);)this.i+=2;let r=e[this.i],o=e[this.i+1],l=e[this.i+2],n=e[this.i+3],a=h=>l===r?o:o+(n-o)*(h-r)/(l-r);return[a(t),a(i)]}};function Yt(s,t){let i=new Set;for(let a=0;a<s.length;a+=2)i.add(s[a]);for(let a=0;a<t.length;a+=2)i.add(t[a]);let e=[...i].sort((a,h)=>a-h),r=new et(s),o=new et(t),l=[],n=e.length-2;for(let a=0;a<=n;a++){let h=e[a],c=e[a+1],[u,p]=r.at(h,c),[d,v]=o.at(h,c);u===d&&p===v||l.push(h,c,u,p,d,v,+(a===0),+(a===n))}return l}var it=(s,t)=>({x0:Math.max(s.x0,t.x0),y0:Math.max(s.y0,t.y0),x1:Math.min(s.x1,t.x1),y1:Math.min(s.y1,t.y1)}),pt=s=>!(s.x1>s.x0&&s.y1>s.y0);function z(s,t=0){let i=1/0,e=1/0,r=-1/0,o=-1/0;for(let l=0;l<s.length;l+=2){let n=s[l],a=s[l+1];n<i&&(i=n),n>r&&(r=n),a<e&&(e=a),a>o&&(o=a)}return{x0:i-t,y0:e-t,x1:r+t,y1:o+t}}function rt(s){let t=[...s].sort((e,r)=>e.x0-r.x0),i=[];for(let e of t){for(let r=i.length-1;r>=0;r--)i[r].x1<=e.x0&&i.splice(r,1);for(let r of i)if(r.y0<e.y1&&e.y0<r.y1)return!0;i.push(e)}return!1}var U=class{constructor(t,i,e,r){f(this,"stops",[]);if(this.x0=t,this.y0=i,this.x1=e,this.y1=r,![t,i,e,r].every(Number.isFinite))throw TypeError("a gradient takes finite coordinates")}addColorStop(t,i){if(!(t>=0&&t<=1))throw RangeError("offset out of range");if(!j(i))throw new DOMException(`'${i}' could not be read as a colour`,"SyntaxError");this.stops.push({offset:t,color:i})}},Y=typeof Path2D=="function"?Path2D:class{},dt=class V extends Y{constructor(i){super(i);f(this,"calls",[]);f(this,"unsupported",!1);i instanceof V?(this.calls.push(...i.calls),this.unsupported=i.unsupported):i!==void 0&&(this.unsupported=!0)}note(i,e,r=e){var o;this.calls.push([i,e]),(o=Y.prototype[i])==null||o.apply(this,r)}unfollowed(i,e){this.unsupported=!0,this.note(i,[],e)}moveTo(i,e){this.note("moveTo",[i,e])}lineTo(i,e){this.note("lineTo",[i,e])}closePath(){this.note("closePath",[])}rect(i,e,r,o){this.note("rect",[i,e,r,o])}arc(i,e,r,o,l,n){this.note("arc",[i,e,r,o,l,+!!n])}quadraticCurveTo(i,e,r,o){this.note("quadraticCurveTo",[i,e,r,o])}bezierCurveTo(i,e,r,o,l,n){this.note("bezierCurveTo",[i,e,r,o,l,n])}arcTo(...i){this.unfollowed("arcTo",i)}ellipse(...i){this.unfollowed("ellipse",i)}roundRect(...i){this.unfollowed("roundRect",i)}addPath(i,e){var r;!(i instanceof V)||e!==void 0?this.unsupported=!0:(this.calls.push(...i.calls),this.unsupported||(this.unsupported=i.unsupported)),(r=Y.prototype.addPath)==null||r.call(this,i,e)}};function Gt(s){let t=globalThis,i=Object.prototype.hasOwnProperty.call(t,"Path2D"),e=t.Path2D;t.Path2D=dt;try{s()}finally{i?t.Path2D=e:delete t.Path2D}}var Vt=.25;function jt(s,t,i,e){if(i==="round")return!1;let r=s.points,o=r.length/2,l=+!s.closed,n=s.closed?o:o-1;for(let a=l;a<n;a++){let h=(a-1+o)%o,c=(a+1)%o,u=r[2*a]-r[2*h],p=r[2*a+1]-r[2*h+1],d=r[2*c]-r[2*a],v=r[2*c+1]-r[2*a+1],g=Math.hypot(u,p),b=Math.hypot(d,v);if(g===0||b===0)continue;let m=Math.max(-1,Math.min(1,(u*d+p*v)/(g*b))),w=Math.sqrt((1+m)/2);if((i==="miter"&&w>0&&1/w<=e?t*(1/w-1):t*(1-w))>Vt)return!0}return!1}function Ht(s,t){let i=s.points;for(let e=2;e<i.length;e+=2)if(Math.hypot(i[e]-i[e-2],i[e+1]-i[e-1])<t)return!0;return!1}function qt(s){let t=[],i=()=>t.push(0,0,-1,0);i(),i();for(let{points:e,closed:r}of s){let o=e.length/2,l=r&&o>=3;l&&t.push(e[2*(o-2)],e[2*(o-2)+1],0,0,e[2*(o-1)],e[2*(o-1)+1],0,0);let n=0;for(let a=0;a<o;a++)a>0&&(n+=Math.hypot(e[2*a]-e[2*a-2],e[2*a+1]-e[2*a-1])),t.push(e[2*a],e[2*a+1],1,n);l&&(n+=Math.hypot(e[0]-e[2*(o-1)],e[1]-e[2*(o-1)+1]),t.push(e[0],e[1],1,n),t.push(e[2],e[3],0,0,e[4],e[5],0,0)),i()}return i(),t}var x=Math.PI*2;function Kt(s,t){let i=2*Math.sqrt(Math.max(.2/Math.max(s,.1),1e-6));return Math.min(512,Math.max(4,Math.ceil(Math.abs(t)/Math.min(i,Math.PI/4))))}var ot=new Set(["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","globalAlpha","globalCompositeOperation","lineDashOffset","font","textAlign","textBaseline","direction","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"]),st=new Set(["fontKerning","fontStretch","fontVariantCaps","letterSpacing","wordSpacing","textRendering"]),at=new Set(["imageSmoothingEnabled","imageSmoothingQuality"]),lt=s=>!!(s.rect||s.circle)||s.points.length>=6,Jt=class{constructor(t,i){f(this,"commands",[]);f(this,"ctx");f(this,"texts",[]);f(this,"takesText",!0);f(this,"state");f(this,"stack",[]);f(this,"path",[]);f(this,"ok",!0);f(this,"stepStart",0);f(this,"solid",null);this.dpr=t,this.measure=i,this.reset({x0:0,y0:0,x1:1/0,y1:1/0}),this.ctx=this.proxy()}region(t,i){let e=this.dpr,r={x0:t.x*e,y0:t.y*e,x1:(t.x+t.width)*e,y1:(t.y+t.height)*e},o=[],l=(i==null?void 0:i.text)!==!1;return{step:n=>{this.reset(r),this.texts=o,this.takesText=l;let a={commands:this.commands.length,texts:o.length};this.stepStart=a.commands,this.ok=!0;try{Gt(()=>n(this.ctx))}catch{this.ok=!1}return this.ok?!0:(this.commands.length=a.commands,o.length=a.texts,!1)},drawText:n=>Xt(n,o)}}reset(t){this.state={fillStyle:"#000000",strokeStyle:"#000000",lineWidth:1,lineCap:"butt",lineJoin:"miter",miterLimit:10,globalAlpha:1,globalCompositeOperation:"source-over",lineDash:[],lineDashOffset:0,font:"10px sans-serif",textAlign:"start",textBaseline:"alphabetic",direction:"inherit",shadowBlur:0,shadowColor:"rgba(0, 0, 0, 0)",shadowOffsetX:0,shadowOffsetY:0,filter:"none",textExtras:{},transform:[this.dpr,0,0,this.dpr,0,0],clip:t},this.stack=[],this.path=[]}unsupported(){this.ok=!1}copyState(){let t=this.state;return{...t,lineDash:[...t.lineDash],textExtras:{...t.textExtras}}}axisAligned(){let t=this.state.transform;return t[1]===0&&t[2]===0}uniform(){let t=this.state.transform;return this.axisAligned()&&Math.abs(t[0])===Math.abs(t[3])}setMatrix(t){t.every(Number.isFinite)&&(this.state.transform=t)}multiply(t,i,e,r,o,l){let[n,a,h,c,u,p]=this.state.transform;this.setMatrix([n*t+h*i,a*t+c*i,n*e+h*r,a*e+c*r,n*o+h*l+u,a*o+c*l+p])}current(){return this.path[this.path.length-1]}moveTo(t,i){if(!Number.isFinite(t)||!Number.isFinite(i))return;let e=this.state.transform;this.path.push({points:[e[0]*t+e[2]*i+e[4],e[1]*t+e[3]*i+e[5]],closed:!1})}lineTo(t,i){if(!Number.isFinite(t)||!Number.isFinite(i))return;let e=this.current();if(!e||e.closed)return this.moveTo(t,i);let r=this.state.transform;e.points.push(r[0]*t+r[2]*i+r[4],r[1]*t+r[3]*i+r[5]),e.rect=void 0,e.circle=void 0}closePath(){let t=this.current();!t||t.closed||(t.closed=!0,this.path.push({points:[t.points[0],t.points[1]],closed:!1}))}rect(t,i,e,r){if(![t,i,e,r].every(Number.isFinite))return;let o=this.state.transform,l=o[0]*t+o[2]*i+o[4],n=o[1]*t+o[3]*i+o[5],a=o[0]*(t+e)+o[2]*i+o[4],h=o[1]*(t+e)+o[3]*i+o[5],c=o[0]*(t+e)+o[2]*(i+r)+o[4],u=o[1]*(t+e)+o[3]*(i+r)+o[5],p={points:[l,n,a,h,c,u,o[0]*t+o[2]*(i+r)+o[4],o[1]*t+o[3]*(i+r)+o[5]],closed:!0};this.axisAligned()&&(p.rect={x0:Math.min(l,c),y0:Math.min(n,u),x1:Math.max(l,c),y1:Math.max(n,u)}),this.path.push(p),this.path.push({points:[l,n],closed:!1})}arc(t,i,e,r,o,l=!1){if(![t,i,e,r,o].every(Number.isFinite))return;if(e<0)throw new DOMException("negative radius","IndexSizeError");let n=o-r;n=!l&&n>=x?x:l&&-n>=x?-x:l?-(((r-o)%x+x)%x):(n%x+x)%x;let a=this.current(),h=this.state.transform,c=t+e*Math.cos(r),u=i+e*Math.sin(r),p=!a||a.closed||a.points.length===2&&Math.abs(a.points[0]-(h[0]*c+h[2]*u+h[4]))<1e-6&&Math.abs(a.points[1]-(h[1]*c+h[3]*u+h[5]))<1e-6,d=Kt(e*Math.abs(h[0]),n);for(let g=0;g<=d;g++){let b=r+n*g/d;this.lineTo(t+e*Math.cos(b),i+e*Math.sin(b))}let v=this.current();Math.abs(n)>=x-1e-9&&p&&this.uniform()&&v&&(v.circle={x:h[0]*t+h[4],y:h[3]*i+h[5],r:e*Math.abs(h[0])})}curve(t,i){(!this.current()||this.current().closed)&&this.moveTo(t[0],t[1]);let e=this.current(),r=this.state.transform;if(!e||!this.axisAligned()||r[0]===0||r[3]===0)return this.unsupported();let o=[(e.points[e.points.length-2]-r[4])/r[0],(e.points[e.points.length-1]-r[5])/r[3],...t,...i],l=0;for(let a=2;a<o.length;a+=2)l+=Math.hypot((o[a]-o[a-2])*r[0],(o[a+1]-o[a-1])*r[3]);let n=Math.max(4,Math.min(64,Math.ceil(l/3)));for(let a=1;a<=n;a++){let h=a/n,c=o.length===6?[(1-h)**2,2*h*(1-h),h*h]:[(1-h)**3,3*h*(1-h)**2,3*h*h*(1-h),h**3],u=0,p=0;c.forEach((d,v)=>{u+=d*o[2*v],p+=d*o[2*v+1]}),this.lineTo(u,p)}}withPath(t,i){let e=this.path;this.path=[],t(),i(),this.path=e}onPath(t,i){if(!(t instanceof dt)||t.unsupported)return this.unsupported();this.withPath(()=>{for(let[e,r]of t.calls)e==="moveTo"?this.moveTo(r[0],r[1]):e==="lineTo"?this.lineTo(r[0],r[1]):e==="closePath"?this.closePath():e==="rect"?this.rect(r[0],r[1],r[2],r[3]):e==="arc"?this.arc(r[0],r[1],r[2],r[3],r[4],!!r[5]):e==="quadraticCurveTo"?this.curve([r[0],r[1]],[r[2],r[3]]):e==="bezierCurveTo"&&this.curve([r[0],r[1],r[2],r[3]],[r[4],r[5]])},i)}baseColor(t){let i=this.solid;if(i&&i.style===t)return i.color;let e=k(y(t));return this.solid={style:t,color:e},e}alpha(){return Math.max(0,Math.min(1,this.state.globalAlpha))}solidColor(t){let i=this.baseColor(t),e=this.alpha();return[i[0]*e,i[1]*e,i[2]*e,i[3]*e]}paint(t){let i=this.alpha();if(typeof t=="string")return{kind:"solid",color:this.solidColor(t)};if(!(t instanceof U))return null;if(t.stops.length===0)return{kind:"solid",color:[0,0,0,0]};if(t.stops.length>4)return null;let e=this.state.transform,r=t.x0===t.x1||t.y0===t.y1;if(!this.axisAligned()||!this.uniform()&&!r)return null;let o=[...t.stops].sort((l,n)=>l.offset-n.offset).map(l=>{let n=y(l.color);return{offset:l.offset,color:[n[0],n[1],n[2],n[3]*i]}});return{kind:"linear",x0:e[0]*t.x0+e[4],y0:e[3]*t.y0+e[5],x1:e[0]*t.x1+e[4],y1:e[3]*t.y1+e[5],stops:o}}plain(){let t=this.state;return t.globalCompositeOperation!=="source-over"||t.filter!=="none"?!1:t.shadowBlur===0&&t.shadowOffsetX===0&&t.shadowOffsetY===0?!0:!(y(t.shadowColor)[3]>0)}fill(t="nonzero"){if(!this.plain())return this.unsupported();let i=this.paint(this.state.fillStyle);if(!i)return this.unsupported();let e=this.path.filter(lt);if(e.length===0||i.kind==="solid"&&i.color[3]===0)return;if(e.length>1&&rt(e.map(n=>z(n.points)))){let n=i.kind==="solid"&&i.color[3]>=1,a=Math.sign(Z(e[0].points));if(!n||t!=="nonzero"||e.some(h=>Math.sign(Z(h.points))!==a))return this.unsupported()}if(i.kind==="solid"&&e.every(n=>n.rect))return this.fillRects(e,i.color);if(i.kind==="solid"&&e.every(n=>n.circle)){let n=[];for(let a of e)n.push(a.circle.x,a.circle.y,a.circle.r,...i.color);this.commands.push({type:"circles",values:n,clip:this.state.clip});return}let r=[];for(let n of e){let a=Ut(n.points);if(!a)return this.unsupported();for(let h of a)r.push(h)}let o=z(e.flatMap(n=>n.points)),l=it({x0:Math.floor(o.x0),y0:Math.floor(o.y0),x1:Math.ceil(o.x1),y1:Math.ceil(o.y1)},this.state.clip);r.length>0&&!pt(l)&&this.commands.push({type:"fill",spans:r,bounds:l,paint:i,clip:this.state.clip})}fillRects(t,i){for(let e of t)this.pushRect(e.rect,i)}pushRect(t,i,e=1){let r=this.state.clip,o=Math.max(t.x0,r.x0),l=Math.max(t.y0,r.y0),n=Math.min(t.x1,r.x1),a=Math.min(t.y1,r.y1);if(!(n>o&&a>l))return;let h=this.commands[this.commands.length-1],c=h&&h.type==="rects"&&this.commands.length>this.stepStart?h.values:null,u=i[0]*e,p=i[1]*e,d=i[2]*e,v=i[3]*e;c?c.push(o,l,n,a,u,p,d,v):this.commands.push({type:"rects",values:[o,l,n,a,u,p,d,v]})}fillRect(t,i,e,r){let o=this.state.fillStyle;if(typeof o!="string"||!this.axisAligned()||!this.plain())return this.withPath(()=>this.rect(t,i,e,r),()=>this.fill());if(!(Number.isFinite(t)&&Number.isFinite(i)&&Number.isFinite(e)&&Number.isFinite(r)))return;let l=this.baseColor(o),n=this.alpha();if(l[3]*n===0)return;let a=this.state.transform,h=a[0]*t+a[4],c=a[0]*(t+e)+a[4],u=a[3]*i+a[5],p=a[3]*(i+r)+a[5];this.pushRect({x0:Math.min(h,c),y0:Math.min(u,p),x1:Math.max(h,c),y1:Math.max(u,p)},l,n)}stroke(){if(!this.plain())return this.unsupported();let t=this.paint(this.state.strokeStyle);if(!t||t.kind!=="solid"||!this.uniform())return this.unsupported();if(t.color[3]===0)return;let i=this.state,e=Math.abs(i.transform[0]),r=i.lineWidth*e,o=this.path.filter(a=>a.points.length>=4&&(i.lineCap!=="butt"||a.points.some((h,c)=>h!==a.points[c%2])));if(o.length===0)return;let l=this.dash(o,e);if(l===void 0||!this.drawsAlike(o,r,t.color[3]))return this.unsupported();let n=i.lineCap==="round"?1:i.lineCap==="square"?2:0;this.commands.push({type:"stroke",points:qt(o),color:t.color,width:r,cap:n,dash:l,clip:i.clip})}dash(t,i){let e=this.state;if(e.lineDash.length===0)return null;if(e.lineDash.length>4||e.lineDashOffset!==0||e.lineCap!=="butt"||t.some(o=>o.closed||o.points.length!==4))return;let r=e.lineDash.map(o=>o*i);for(;r.length<4;)r.push(...r.slice(0,4-r.length));return r}drawsAlike(t,i,e){let r=this.state,o=i/2;if(i>1&&t.some(n=>jt(n,o,r.lineJoin,r.miterLimit)))return!1;let l=o+(r.lineCap==="butt"?0:o);return!(t.length>1&&rt(t.map(n=>z(n.points,l)))||e<1&&t.some(n=>Ht(n,i)))}clip(){let t=this.path.filter(lt);if(t.length!==1||!t[0].rect)return this.unsupported();this.state.clip=it(this.state.clip,t[0].rect)}text(t,i,e,r,o){let l=t?this.state.strokeStyle:this.state.fillStyle;if(!this.takesText||typeof l!="string"||!this.plain())return this.unsupported();this.texts.push({stroke:t,text:String(i),x:e,y:r,maxWidth:o,state:this.copyState()})}measureText(t){let i=this.measure;if(!i)return{width:String(t).length*6};let e=i.font;i.font=this.state.font;let r=i.measureText(t);return i.font=e,r}methods(){let t=()=>this.state,i=Object.create(null);return Object.assign(i,{save:()=>{this.stack.push(this.copyState())},restore:()=>{let e=this.stack.pop();e&&(this.state=e)},beginPath:()=>{this.path=[]},moveTo:(e,r)=>this.moveTo(e,r),lineTo:(e,r)=>this.lineTo(e,r),closePath:()=>this.closePath(),rect:(e,r,o,l)=>this.rect(e,r,o,l),arc:(e,r,o,l,n,a)=>this.arc(e,r,o,l,n,a),quadraticCurveTo:(e,r,o,l)=>this.curve([e,r],[o,l]),bezierCurveTo:(e,r,o,l,n,a)=>this.curve([e,r,o,l],[n,a]),fill:(e,r)=>typeof e=="object"?this.onPath(e,()=>this.fill(r)):this.fill(e),stroke:e=>e?this.onPath(e,()=>this.stroke()):this.stroke(),clip:e=>typeof e=="object"?this.onPath(e,()=>this.clip()):this.clip(),fillRect:(e,r,o,l)=>this.fillRect(e,r,o,l),strokeRect:(e,r,o,l)=>this.withPath(()=>this.rect(e,r,o,l),()=>this.stroke()),fillText:(e,r,o,l)=>this.text(!1,e,r,o,l),strokeText:(e,r,o,l)=>this.text(!0,e,r,o,l),measureText:e=>this.measureText(e),setLineDash:e=>{e.every(r=>Number.isFinite(r)&&r>=0)&&(t().lineDash=e.length%2?[...e,...e]:[...e])},getLineDash:()=>[...t().lineDash],translate:(e,r)=>this.multiply(1,0,0,1,e,r),scale:(e,r)=>this.multiply(e,0,0,r,0,0),rotate:e=>this.multiply(Math.cos(e),Math.sin(e),-Math.sin(e),Math.cos(e),0,0),transform:(e,r,o,l,n,a)=>this.multiply(e,r,o,l,n,a),setTransform:(e,r,o,l,n,a)=>typeof e=="number"?this.setMatrix([e,r??0,o??0,l??1,n??0,a??0]):this.unsupported(),resetTransform:()=>this.setMatrix([1,0,0,1,0,0]),getTransform:()=>{let[e,r,o,l,n,a]=t().transform;return{a:e,b:r,c:o,d:l,e:n,f:a,m11:e,m12:r,m21:o,m22:l,m41:n,m42:a,is2D:!0,isIdentity:e===1&&r===0&&o===0&&l===1&&n===0&&a===0}},createLinearGradient:(e,r,o,l)=>new U(e,r,o,l)}),i}proxy(){let t=this.methods();return new Proxy({},{get:(i,e)=>{var r;if(typeof e=="string"){if(e in t)return t[e];if(ot.has(e))return this.state[e];if(st.has(e))return this.state.textExtras[e];if(e==="canvas")return(r=this.measure)==null?void 0:r.canvas;if(!at.has(e))return this.unsupported(),()=>{}}},set:(i,e,r)=>(typeof e=="string"&&this.setProp(e,r),!0)})}setProp(t,i){let e=this.state;t==="lineWidth"||t==="miterLimit"?typeof i=="number"&&Number.isFinite(i)&&i>0&&(e[t]=i):t==="globalAlpha"?typeof i=="number"&&Number.isFinite(i)&&i>=0&&i<=1&&(e.globalAlpha=i):t==="fillStyle"||t==="strokeStyle"?i instanceof U?e[t]=i:typeof i=="string"?j(i)&&(e[t]=i):this.unsupported():ot.has(t)?e[t]=i:st.has(t)?this.state.textExtras[t]=i:at.has(t)||this.unsupported()}};function Xt(s,t){for(let i of t){let e=i.state;if(pt(e.clip))continue;s.save(),s.setTransform(1,0,0,1,0,0),Number.isFinite(e.clip.x1)&&Number.isFinite(e.clip.y1)&&(s.beginPath(),s.rect(e.clip.x0,e.clip.y0,e.clip.x1-e.clip.x0,e.clip.y1-e.clip.y0),s.clip());let[r,o,l,n,a,h]=e.transform;s.setTransform(r,o,l,n,a,h),s.font=e.font,s.textAlign=e.textAlign,s.textBaseline=e.textBaseline,s.direction=e.direction,s.globalAlpha=e.globalAlpha,Object.assign(s,e.textExtras),i.stroke?(s.strokeStyle=e.strokeStyle,s.lineWidth=e.lineWidth,s.strokeText(i.text,i.x,i.y,i.maxWidth)):(s.fillStyle=e.fillStyle,s.fillText(i.text,i.x,i.y,i.maxWidth)),s.restore()}}function Qt(s,t){return new Jt(s,t)}var B=`#version 300 es
precision highp float;
uniform vec2 u_canvas;
uniform float u_dpr;
uniform int u_log;
uniform int u_invert;
uniform float u_yA;
uniform float u_yB;
uniform float u_logOffset;
uniform float u_min;
uniform float u_logFloor;
uniform float u_logK;
uniform float u_top;
uniform float u_bottom;
out vec4 v_color;

// A price (relative to the base price) to a CSS-pixel y, as priceToYMapper
// does; mappedY in yMapping.ts is the same steps in TypeScript.
float cssY(float rel) {
  if (u_log == 1) {
    float v = log(max(1.0 + (rel + u_logOffset) / u_min, u_logFloor)) * u_logK;
    return u_invert == 1 ? u_top + v : u_bottom - v;
  }
  return u_yA + rel * u_yB;
}

float snap(float v) { return floor(v + ${kt.toFixed(4)}); }

vec4 toClip(vec2 dev) {
  return vec4(dev.x / u_canvas.x * 2.0 - 1.0, 1.0 - dev.y / u_canvas.y * 2.0, 0.0, 1.0);
}

// The corners of a quad as two triangles.
vec2 corner(int k) {
  if (k == 0) return vec2(0.0, 0.0);
  if (k == 1 || k == 4) return vec2(1.0, 0.0);
  if (k == 2 || k == 3) return vec2(0.0, 1.0);
  return vec2(1.0, 1.0);
}

// Nothing to draw: every vertex at one point off the canvas.
const vec4 NOWHERE = vec4(-2.0, -2.0, 0.0, 1.0);
`,Zt=`${B}
in vec4 a_ohlc;
in vec2 a_vd;
uniform float u_x0;
uniform float u_unit;
uniform float u_wick;
uniform float u_body;
uniform vec4 u_upBody;
uniform vec4 u_downBody;
uniform vec4 u_upWick;
uniform vec4 u_downWick;

void main() {
  int vid = gl_VertexID % 12;
  vec2 cr = corner(vid % 6);
  bool up = a_vd.y > 0.5;
  float cx = (u_x0 + float(gl_InstanceID) * u_unit) * u_dpr;
  float wickLeft = snap(cx - u_wick * 0.5);
  float left;
  float width;
  float top;
  float height;
  if (vid < 6) {
    float h = snap(cssY(a_ohlc.y) * u_dpr);
    float l = snap(cssY(a_ohlc.z) * u_dpr);
    left = wickLeft;
    width = u_wick;
    top = min(h, l);
    height = max(abs(l - h), 1.0);
    v_color = up ? u_upWick : u_downWick;
  } else {
    float o = snap(cssY(a_ohlc.x) * u_dpr);
    float c = snap(cssY(a_ohlc.w) * u_dpr);
    left = wickLeft - (u_body - u_wick) * 0.5;
    width = u_body;
    top = min(o, c);
    height = max(abs(c - o), u_wick);
    v_color = up ? u_upBody : u_downBody;
  }
  gl_Position = toClip(vec2(left + cr.x * width, top + cr.y * height));
}
`,te=`${B}
in vec4 a_ohlc;
in vec2 a_vd;
uniform float u_x0;
uniform float u_unit;
uniform float u_wick;
uniform float u_body;
uniform float u_volBottom;
uniform float u_volScale;
uniform vec4 u_volUp;
uniform vec4 u_volDown;

void main() {
  vec2 cr = corner(gl_VertexID % 6);
  float cx = (u_x0 + float(gl_InstanceID) * u_unit) * u_dpr;
  float left = snap(cx - u_wick * 0.5) - (u_body - u_wick) * 0.5;
  float bottom = snap(u_volBottom * u_dpr);
  float top = snap((u_volBottom - a_vd.x * u_volScale) * u_dpr);
  if (bottom - top < 1.0) { gl_Position = NOWHERE; v_color = vec4(0.0); return; }
  v_color = a_vd.y > 0.5 ? u_volUp : u_volDown;
  gl_Position = toClip(vec2(left + cr.x * u_body, top + cr.y * (bottom - top)));
}
`,ee=`${B}
in vec4 a_col;
in float a_up;
uniform vec4 u_upBody;
uniform vec4 u_downBody;

void main() {
  vec2 cr = corner(gl_VertexID % 6);
  float left = snap(a_col.x * u_dpr);
  float width = max(1.0, snap((a_col.x + 1.0) * u_dpr) - left);
  float t = snap(cssY(a_col.y) * u_dpr);
  float b = snap(cssY(a_col.z) * u_dpr);
  v_color = a_up > 0.5 ? u_upBody : u_downBody;
  gl_Position = toClip(vec2(left + cr.x * width, min(t, b) + cr.y * max(abs(b - t), 1.0)));
}
`,ie=`${B}
in vec4 a_col;
in float a_up;
uniform float u_volBottom;
uniform float u_volScale;
uniform vec4 u_volUp;
uniform vec4 u_volDown;

void main() {
  vec2 cr = corner(gl_VertexID % 6);
  float left = snap(a_col.x * u_dpr);
  float width = max(1.0, snap((a_col.x + 1.0) * u_dpr) - left);
  float bottom = snap(u_volBottom * u_dpr);
  float top = snap((u_volBottom - a_col.w * u_volScale) * u_dpr);
  if (bottom - top < 1.0) { gl_Position = NOWHERE; v_color = vec4(0.0); return; }
  v_color = a_up > 0.5 ? u_volUp : u_volDown;
  gl_Position = toClip(vec2(left + cr.x * width, top + cr.y * (bottom - top)));
}
`,re=`${B}
in vec4 a_rect;
in vec4 a_color;
in vec2 a_dash;
flat out vec4 v_rect;
flat out vec2 v_dash;

void main() {
  vec2 cr = corner(gl_VertexID % 6);
  v_rect = a_rect * u_dpr;
  v_dash = a_dash * u_dpr;
  v_color = a_color;
  gl_Position = toClip(mix(floor(v_rect.xy), ceil(v_rect.zw), cr));
}
`,oe=`#version 300 es
precision highp float;
uniform vec2 u_canvas;
uniform int u_union;
in vec4 v_color;
flat in vec4 v_rect;
flat in vec2 v_dash;
out vec4 outColor;

// The share of rows [y, y + 1] inside the rectangle and, dashed, on a dash.
float rows(float y) {
  float lo = max(y, v_rect.y);
  float hi = min(y + 1.0, v_rect.w);
  if (hi <= lo) return 0.0;
  if (v_dash.x <= 0.0) return hi - lo;
  // A dash period is longer than a device pixel, so the row meets the dash
  // of the period it starts in and the next (a third to spare).
  float period = v_dash.x + v_dash.y;
  float first = v_rect.y + floor((lo - v_rect.y) / period) * period;
  float on = 0.0;
  for (int i = 0; i < 3; i++) {
    float start = first + float(i) * period;
    on += max(0.0, min(hi, start + v_dash.x) - max(lo, start));
  }
  return on;
}

void main() {
  // This pixel's top-left corner in device pixels, y down.
  vec2 p = vec2(floor(gl_FragCoord.x), u_canvas.y - floor(gl_FragCoord.y) - 1.0);
  float coverage = clamp(min(p.x + 1.0, v_rect.z) - max(p.x, v_rect.x), 0.0, 1.0) * rows(p.y);
  outColor = u_union == 1 ? vec4(v_color.rgb * coverage, coverage) : v_color * coverage;
}
`,I=`#version 300 es
precision highp float;
uniform vec2 u_canvas;
uniform vec4 u_clip;
in vec4 v_color;
out vec4 outColor;

void main() {
  vec2 p = vec2(floor(gl_FragCoord.x), u_canvas.y - floor(gl_FragCoord.y) - 1.0);
  vec2 c = clamp(min(p + 1.0, u_clip.zw) - max(p, u_clip.xy), 0.0, 1.0);
  outColor = v_color * (c.x * c.y);
}
`,A=24,T=5,nt=T*4,N=10,S=N*4,L=()=>{},M=["a_ohlc","a_vd","a_col","a_up","a_rect","a_color","a_dash"],pe=class vt{constructor(t,i){f(this,"label");f(this,"gl");f(this,"kit");f(this,"drawer");f(this,"candleBars");f(this,"volumeBars");f(this,"candleColumns");f(this,"volumeColumns");f(this,"rects");f(this,"seriesBuffer");f(this,"columnBuffer");f(this,"rectBuffer");f(this,"uploads",new J);f(this,"gpuFloats",0);f(this,"columns",new Float32Array(4096*T));f(this,"rectValues",new Float32Array(64*N));f(this,"clip",[0,0,0,0]);f(this,"lost",!1);f(this,"lostCallback",null);f(this,"restoredCallback",null);f(this,"release",L);f(this,"handleLost",t=>{var i;t.preventDefault(),!this.lost&&(this.lost=!0,this.release(),this.release=L,(i=this.lostCallback)==null||i.call(this))});f(this,"handleRestored",()=>{var i;if(!this.lost||this.gl.isContextLost())return;let t=Rt();if(!t){E(this.gl);return}try{this.build()}catch(e){t(),G(e),E(this.gl);return}this.release=t,this.lost=!1,(i=this.restoredCallback)==null||i.call(this)});this.canvas=t,this.gl=i,this.kit=new Dt(i),this.label=se(i),this.build(),t.addEventListener("webglcontextlost",this.handleLost),t.addEventListener("webglcontextrestored",this.handleRestored)}static create(t={}){if(typeof document>"u")return null;let i=document.createElement("canvas"),e=null;try{e=i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:t.failIfMajorPerformanceCaveat??!1})}catch(r){return G(r),null}if(!e)return null;try{let r=new vt(i,e);return r.release=t.release??L,r}catch(r){return G(r),E(e),null}}build(){let t=this.kit;Object.assign(this,{candleBars:t.program(Zt,I,M),volumeBars:t.program(te,I,M),candleColumns:t.program(ee,I,M),volumeColumns:t.program(ie,I,M),rects:t.program(re,oe,M),seriesBuffer:t.buffer(),columnBuffer:t.buffer(),rectBuffer:t.buffer(),drawer:new zt(t),uploads:new J,gpuFloats:0})}onRestored(t){this.restoredCallback=t}onLost(t){this.lostCallback=t,(this.lost||this.gl.isContextLost())&&(this.lost=!0,queueMicrotask(()=>{this.lostCallback===t&&t()}))}recorder(t,i){return Qt(t,i)}render(t){let i=this.gl;if(this.lost||i.isContextLost())return{series:!1,volume:!1,background:!1,recorded:!1,under:!1};let e=ht(t.recorded)?t.recorded:null,r=ht(t.under)?t.under:null,o={series:t.candles,volume:t.volume!==null,background:t.background!==null,recorded:e!==null,under:r!==null};return i.viewport(0,0,this.canvas.width,this.canvas.height),i.disable(i.SCISSOR_TEST),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),t.background&&this.drawBackground(t,t.background),r&&this.drawRecorded(t,r),this.drawSeries(t),e&&this.drawRecorded(t,e),o}drawSeries(t){let i=this.gl,{data:e,viewport:r,dpr:o}=t;if(e.length===0||!t.candles&&!t.volume)return;this.syncSeries(t);let l=Math.max(0,r.visibleRange.from),n=Math.min(r.visibleRange.to,e.length-1);if(n<l)return;let{chartRect:a}=r;this.clip=[a.x*o,a.y*o,(a.x+a.width)*o,(a.y+a.height)*o];let h=Math.floor(this.clip[0]),c=Math.floor(this.clip[1]),u=Math.ceil(this.clip[2])-h,p=Math.ceil(this.clip[3])-c;i.enable(i.SCISSOR_TEST),i.scissor(h,this.canvas.height-c-p,Math.max(0,u),Math.max(0,p)),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA);let d=St(r),v=d?this.buildColumns(t,l,n):0;t.volume&&this.drawVolume(t,l,n,d,v);let{min:g,max:b}=r.priceRange;t.candles&&b-g!==0&&this.drawCandles(t,l,n,d,v),i.disable(i.SCISSOR_TEST)}drawRecorded(t,i){i.commands.length!==0&&this.drawer.draw(i.commands,this.canvas.width,this.canvas.height,(e,r)=>this.drawRecordedRects(t,e,r))}drawRecordedRects(t,i,e){let r=this.gl,o=this.use(this.rects,t);this.kit.float(o,"u_dpr",1),this.kit.int(o,"u_union",0),r.bindBuffer(r.ARRAY_BUFFER,this.rectBuffer),r.bufferData(r.ARRAY_BUFFER,i,r.STREAM_DRAW),this.bindRects(o,0),r.drawArraysInstanced(r.TRIANGLES,0,6,e)}destroy(){this.canvas.removeEventListener("webglcontextlost",this.handleLost),this.canvas.removeEventListener("webglcontextrestored",this.handleRestored),this.lostCallback=null,this.restoredCallback=null,this.release(),this.release=L;let t=this.gl;if(t.isContextLost())this.canvas.addEventListener("webglcontextrestored",()=>E(t),{once:!0});else{for(let i of[this.candleBars,this.volumeBars,this.candleColumns,this.volumeColumns,this.rects])this.kit.deleteProgram(i);this.drawer.destroy(),t.deleteBuffer(this.seriesBuffer),t.deleteBuffer(this.columnBuffer),t.deleteBuffer(this.rectBuffer),E(t)}this.canvas.remove()}syncSeries(t){let i=this.gl,e=this.uploads.sync(t.data,t.seriesRevision),r=this.uploads.values;i.bindBuffer(i.ARRAY_BUFFER,this.seriesBuffer),e.full||r.length!==this.gpuFloats?(i.bufferData(i.ARRAY_BUFFER,r,i.DYNAMIC_DRAW),this.gpuFloats=r.length):e.to>e.from&&i.bufferSubData(i.ARRAY_BUFFER,e.from*A,r,e.from*6,(e.to-e.from)*6)}buildColumns(t,i,e){let{viewport:r,data:o}=t,l=r.barWidth+r.barSpacing,n=-r.offset+r.chartRect.x+r.barWidth/2,a=this.uploads.base,h=0;Ct(o,i,e,u=>u*l+n,u=>{if((h+1)*T>this.columns.length){let d=new Float32Array(this.columns.length*2);d.set(this.columns),this.columns=d}let p=h*T;this.columns[p]=u.x,this.columns[p+1]=u.high-a,this.columns[p+2]=u.low-a,this.columns[p+3]=u.volume,this.columns[p+4]=+(u.close>=u.open),h++});let c=this.gl;return c.bindBuffer(c.ARRAY_BUFFER,this.columnBuffer),c.bufferData(c.ARRAY_BUFFER,this.columns.subarray(0,h*T),c.STREAM_DRAW),h}drawBackground(t,i){let{viewport:e,theme:r}=t,o=At(r),l=i.grid?Mt(e,i.marks):{horizontal:[],vertical:[]},n={horizontal:o.horizontal.visible?l.horizontal:[],vertical:o.vertical.visible?l.vertical:[]},a=n.horizontal.length+n.vertical.length,h=a+i.rects.length;if(h===0)return;this.rectValues.length<h*N&&(this.rectValues=new Float32Array(h*N*2));let c=this.rectValues,u=0,p=(_,mt,_t,gt,xt,yt,F)=>{c[u++]=_,c[u++]=mt,c[u++]=_t,c[u++]=gt;for(let O=0;O<4;O++)c[u++]=xt[O]*yt;c[u++]=F?F[0]:0,c[u++]=F?F[1]:0},d=k(y(o.horizontal.visible?o.horizontal.color:o.vertical.color)),{chartRect:v}=e;for(let _ of n.horizontal)p(v.x,_-.5,v.x+v.width,_+.5,d,1);for(let _ of n.vertical)p(_-.5,v.y,_+.5,v.y+v.height,d,1);let g="",b=d;for(let _ of i.rects)_.color!==g&&(g=_.color,b=k(y(_.color))),p(_.x,_.y,_.x+_.width,_.y+_.height,b,_.alpha,_.dash);let m=this.gl,w=this.use(this.rects,t);m.bindBuffer(m.ARRAY_BUFFER,this.rectBuffer),m.bufferData(m.ARRAY_BUFFER,c.subarray(0,u),m.STREAM_DRAW),a>0&&(m.uniform1i(this.loc(w,"u_union"),1),m.blendColor(0,0,0,d[3]),m.blendFuncSeparate(m.ONE,m.ONE_MINUS_SRC_ALPHA,m.CONSTANT_ALPHA,m.ONE_MINUS_SRC_ALPHA),this.bindRects(w,0),m.drawArraysInstanced(m.TRIANGLES,0,6,a)),i.rects.length>0&&(m.uniform1i(this.loc(w,"u_union"),0),m.blendFunc(m.ONE,m.ONE_MINUS_SRC_ALPHA),this.bindRects(w,a),m.drawArraysInstanced(m.TRIANGLES,0,6,i.rects.length))}drawCandles(t,i,e,r,o){let{theme:l,viewport:n,dpr:a}=t,h=k(y(l.candleUp)),c=k(y(l.candleDown));if(r){let p=this.use(this.candleColumns,t);this.vec4(p,"u_upBody",h),this.vec4(p,"u_downBody",c),this.bindColumns(p),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,o);return}let u=this.use(this.candleBars,t);this.barUniforms(u,n,i,a),this.vec4(u,"u_upBody",h),this.vec4(u,"u_downBody",c),this.vec4(u,"u_upWick",k(y(l.candleUpWick))),this.vec4(u,"u_downWick",k(y(l.candleDownWick))),this.bindBars(u,i),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,12,e-i+1)}drawVolume(t,i,e,r,o){var v;let{data:l,viewport:n,theme:a,dpr:h}=t,c=0;for(let g=i;g<=e;g++)l[g].volume>c&&(c=l[g].volume);if(c===0)return;let{chartRect:u}=n,p=Et(a),d=this.use(r?this.volumeColumns:this.volumeBars,t);if(this.float(d,"u_volBottom",u.y+u.height),this.float(d,"u_volScale",u.height*(((v=t.volume)==null?void 0:v.heightRatio)??.15)/c),this.vec4(d,"u_volUp",k(y(p.up))),this.vec4(d,"u_volDown",k(y(p.down))),r){this.bindColumns(d),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,o);return}this.barUniforms(d,n,i,h),this.bindBars(d,i),this.gl.drawArraysInstanced(this.gl.TRIANGLES,0,6,e-i+1)}barUniforms(t,i,e,r){let o=i.barWidth+i.barSpacing,l=-i.offset+i.chartRect.x+i.barWidth/2,{body:n,wick:a}=Tt(i.barWidth,r);this.float(t,"u_x0",e*o+l),this.float(t,"u_unit",o),this.float(t,"u_wick",a),this.float(t,"u_body",n)}use(t,i){let e=this.gl;this.kit.use(t),e.uniform2f(this.loc(t,"u_canvas"),this.canvas.width,this.canvas.height),this.vec4(t,"u_clip",this.clip),this.float(t,"u_dpr",i.dpr);let r=$t(i.viewport,this.uploads.base);return e.uniform1i(this.loc(t,"u_log"),r.log),e.uniform1i(this.loc(t,"u_invert"),r.invert),this.float(t,"u_yA",r.yA),this.float(t,"u_yB",r.yB),this.float(t,"u_logOffset",r.logOffset),this.float(t,"u_min",r.min),this.float(t,"u_logFloor",r.logFloor),this.float(t,"u_logK",r.logK),this.float(t,"u_top",r.top),this.float(t,"u_bottom",r.bottom),t}bindBars(t,i){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.seriesBuffer),this.attrib(t,"a_ohlc",4,A,i*A),this.attrib(t,"a_vd",2,A,i*A+16)}bindRects(t,i){this.attrib(t,"a_rect",4,S,i*S),this.attrib(t,"a_color",4,S,i*S+16),this.attrib(t,"a_dash",2,S,i*S+32)}bindColumns(t){let i=this.gl;i.bindBuffer(i.ARRAY_BUFFER,this.columnBuffer),this.attrib(t,"a_col",4,nt,0),this.attrib(t,"a_up",1,nt,16)}attrib(t,i,e,r,o){this.kit.attrib(t,i,e,r,o)}float(t,i,e){this.kit.float(t,i,e)}vec4(t,i,e){this.kit.vec4(t,i,e)}loc(t,i){return this.kit.loc(t,i)}};function ht(s){return typeof s=="object"&&!!s&&Array.isArray(s.commands)}function se(s){let t=String(s.getParameter(s.RENDERER));if(t&&t!=="WebKit WebGL")return t;let i=s.getExtension("WEBGL_debug_renderer_info");return i?String(s.getParameter(i.UNMASKED_RENDERER_WEBGL)):t}function E(s){var t;(t=s.getExtension("WEBGL_lose_context"))==null||t.loseContext()}function G(s){console.warn("TradeCanvas: WebGL renderer unavailable, drawing with Canvas 2D.",s)}export{pe as WebGLSeriesRenderer};
