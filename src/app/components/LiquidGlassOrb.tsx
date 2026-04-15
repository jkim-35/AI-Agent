import { useRef, useEffect, useCallback } from "react";

// ─── Pure WebGL Liquid Glass Orb ───────────────────────────────────
// No Three.js or R3F — uses raw WebGL2 with custom GLSL shaders
// for maximum compatibility.

const VERT = `#version 300 es
precision highp float;

in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
out vec4 fragColor;

// ── Simplex 3D noise ──
vec3 mod289(vec3 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 mod289(vec4 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314*r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g, l.zxy);
  vec3 i2 = max(g, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0,i1.z,i2.z,1.0))
  + i.y + vec4(0.0,i1.y,i2.y,1.0))
  + i.x + vec4(0.0,i1.x,i2.x,1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0*floor(p*ns.z*ns.z);
  vec4 x_ = floor(j*ns.z);
  vec4 y_ = floor(j - 7.0*x_);
  vec4 x4 = x_*ns.x + ns.yyyy;
  vec4 y4 = y_*ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x4) - abs(y4);
  vec4 b0 = vec4(x4.xy,y4.xy);
  vec4 b1 = vec4(x4.zw,y4.zw);
  vec4 s0 = floor(b0)*2.0+1.0;
  vec4 s1 = floor(b1)*2.0+1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m = m*m;
  return 42.0*dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

// ── Ray-sphere intersection ──
float sphereIntersect(vec3 ro, vec3 rd, float r){
  float b = dot(ro, rd);
  float c = dot(ro, ro) - r*r;
  float h = b*b - c;
  if(h < 0.0) return -1.0;
  return -b - sqrt(h);
}

// ── Compute deformed normal at point on sphere ──
vec3 deformedNormal(vec3 p, float t){
  float eps = 0.002;
  float freq = 1.6;
  float amp = 0.13;
  
  float base = snoise(p * freq + t * 0.35) * amp
             + snoise(p * freq * 2.0 + t * 0.55 + 10.0) * amp * 0.5
             + snoise(p * freq * 0.6 + t * 0.2 - 5.0) * amp * 0.7;
  
  float dx = snoise((p + vec3(eps,0,0)) * freq + t*0.35)*amp
           + snoise((p + vec3(eps,0,0)) * freq*2.0 + t*0.55+10.0)*amp*0.5
           + snoise((p + vec3(eps,0,0)) * freq*0.6 + t*0.2-5.0)*amp*0.7 - base;
  float dy = snoise((p + vec3(0,eps,0)) * freq + t*0.35)*amp
           + snoise((p + vec3(0,eps,0)) * freq*2.0 + t*0.55+10.0)*amp*0.5
           + snoise((p + vec3(0,eps,0)) * freq*0.6 + t*0.2-5.0)*amp*0.7 - base;
  float dz = snoise((p + vec3(0,0,eps)) * freq + t*0.35)*amp
           + snoise((p + vec3(0,0,eps)) * freq*2.0 + t*0.55+10.0)*amp*0.5
           + snoise((p + vec3(0,0,eps)) * freq*0.6 + t*0.2-5.0)*amp*0.7 - base;
  
  vec3 grad = vec3(dx, dy, dz) / eps;
  return normalize(p - grad);
}

float deformedRadius(vec3 dir, float t){
  float freq = 1.6;
  float amp = 0.13;
  float d = snoise(dir * freq + t*0.35)*amp
          + snoise(dir * freq*2.0 + t*0.55+10.0)*amp*0.5
          + snoise(dir * freq*0.6 + t*0.2-5.0)*amp*0.7;
  return 1.0 + d;
}

// ── 3x3 rotation ──
mat3 rotY(float a){ float c=cos(a),s=sin(a); return mat3(c,0,s, 0,1,0, -s,0,c); }
mat3 rotX(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,-s, 0,s,c); }

void main(){
  vec2 uv = (gl_FragCoord.xy - uResolution * 0.5) / min(uResolution.x, uResolution.y);
  float t = uTime;

  // Camera
  vec3 ro = vec3(0.0, 0.0, 3.8);
  vec3 rd = normalize(vec3(uv, -1.4));

  // Gentle 3D rotation
  mat3 rot = rotY(t * 0.15) * rotX(sin(t * 0.3) * 0.12);

  // Floating offset
  float floatY = sin(t * 0.5) * 0.08;
  ro.y -= floatY;

  // Transform ray into object space
  vec3 tro = rot * ro;
  vec3 trd = rot * rd;

  // Ray march against deformed sphere
  float hit = sphereIntersect(tro, trd, 0.88);

  if(hit < 0.0){
    fragColor = vec4(0.0);
    return;
  }

  vec3 pos = tro + trd * hit;
  vec3 pNorm = normalize(pos);

  // Refine hit with deformation
  float dr = deformedRadius(pNorm, t);
  vec3 hitPos = pNorm * dr;
  vec3 normal = deformedNormal(hitPos, t);

  // View direction
  vec3 viewDir = normalize(-trd);

  // Fresnel
  float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.8);

  // Brand colors
  vec3 green = vec3(0.027, 0.784, 0.506);   // #07c881
  vec3 blue  = vec3(0.0, 0.643, 0.91);      // #00a4e8
  vec3 teal  = vec3(0.18, 0.878, 0.667);    // #2ee0aa
  vec3 mint  = vec3(0.4, 0.95, 0.75);       // light mint
  vec3 deepBlue = vec3(0.05, 0.35, 0.65);   // deep ocean

  // ── Large-scale flowing gradient blobs ──
  // These create clearly visible moving color regions inside the orb
  // Mouse influence: shift blob centers based on cursor position
  vec2 ms = uMouse * 0.8; // scaled mouse influence

  // Blob 1: large slow-moving green region, orbiting clockwise
  float blob1 = snoise(vec3(
    hitPos.x * 1.2 + sin(t * 0.15) * 0.8 + ms.x * 0.5,
    hitPos.y * 1.2 + cos(t * 0.12) * 0.8 + ms.y * 0.5,
    hitPos.z * 1.2 + t * 0.08
  ));
  blob1 = smoothstep(-0.2, 0.6, blob1);

  // Blob 2: blue region drifting the opposite way
  float blob2 = snoise(vec3(
    hitPos.x * 1.0 - cos(t * 0.13) * 0.9 - ms.x * 0.4,
    hitPos.y * 1.0 + sin(t * 0.1) * 0.7 - ms.y * 0.3,
    hitPos.z * 1.0 - t * 0.07 + 5.0
  ));
  blob2 = smoothstep(-0.2, 0.6, blob2);

  // Blob 3: teal accent, faster and smaller
  float blob3 = snoise(vec3(
    hitPos.x * 1.8 + cos(t * 0.2) * 0.6 + ms.y * 0.6,
    hitPos.y * 1.8 - sin(t * 0.18) * 0.6 - ms.x * 0.6,
    hitPos.z * 1.8 + t * 0.12 - 10.0
  ));
  blob3 = smoothstep(0.0, 0.7, blob3);

  // Blob 4: deep blue pool that slowly rotates
  float angle = t * 0.1 + ms.x * 0.3;
  vec3 rotatedPos = vec3(
    hitPos.x * cos(angle) - hitPos.z * sin(angle),
    hitPos.y,
    hitPos.x * sin(angle) + hitPos.z * cos(angle)
  );
  float blob4 = snoise(rotatedPos * 0.9 + vec3(0.0, t * 0.05, 3.0));
  blob4 = smoothstep(-0.1, 0.5, blob4);

  // Compose gradient: start from a base and layer blobs on top
  vec3 baseGrad = mix(green, blue, sin(t * 0.08) * 0.5 + 0.5);
  vec3 gradColor = baseGrad;
  gradColor = mix(gradColor, green, blob1 * 0.6);
  gradColor = mix(gradColor, blue, blob2 * 0.55);
  gradColor = mix(gradColor, teal, blob3 * 0.4);
  gradColor = mix(gradColor, deepBlue, blob4 * 0.3);
  gradColor = mix(gradColor, mint, (blob1 * blob3) * 0.3);

  // Add a slow sweeping highlight band across the sphere
  float sweep = sin(hitPos.y * 2.5 + hitPos.x * 1.5 + t * 0.2 + ms.y * 1.5) * 0.5 + 0.5;
  sweep = smoothstep(0.3, 0.8, sweep);
  gradColor = mix(gradColor, mint * 0.9 + blue * 0.1, sweep * 0.2);

  // Subtle pulsing energy veins
  float vein1 = sin(hitPos.x * 8.0 + hitPos.y * 6.0 + t * 0.5) * 0.5 + 0.5;
  float vein2 = sin(hitPos.y * 7.0 - hitPos.z * 5.0 + t * 0.4) * 0.5 + 0.5;
  float veins = pow(vein1 * vein2, 2.0);
  gradColor += teal * veins * 0.15;

  // ── Iridescence from deformation ──
  float disp = dr - 1.0;
  float iriShift = disp * 12.0;
  vec3 iri = vec3(
    sin(iriShift) * 0.5 + 0.5,
    sin(iriShift + 2.094) * 0.5 + 0.5,
    sin(iriShift + 4.189) * 0.5 + 0.5
  );

  // ── Final composition ──
  // The gradient is the dominant interior color
  vec3 col = gradColor * 0.85 + iri * 0.08;

  // Fresnel glass edge
  vec3 fresnelCol = mix(blue, vec3(1.0), 0.5);
  col = mix(col, fresnelCol, fresnel * 0.6);

  // Specular — mouse shifts the light direction for interactive highlights
  vec3 lightDir = normalize(vec3(1.0 + ms.x * 1.5, 1.0 + ms.y * 1.5, 2.0));
  vec3 halfV = normalize(lightDir + viewDir);
  float spec = pow(max(dot(normal, halfV), 0.0), 80.0);
  col += vec3(1.0) * spec * 0.6;

  // Secondary specular for premium feel
  vec3 lightDir2 = normalize(vec3(-1.5, 0.5, 1.0));
  vec3 halfV2 = normalize(lightDir2 + viewDir);
  float spec2 = pow(max(dot(normal, halfV2), 0.0), 40.0);
  col += teal * spec2 * 0.3;

  // Center glow
  col += green * (1.0 - fresnel) * 0.12;

  // Edge glow ring
  float edgeGlow = smoothstep(0.15, 0.55, fresnel);
  col += mix(green, blue, sin(t * 0.3) * 0.5 + 0.5) * edgeGlow * 0.25;

  float alpha = mix(0.65, 0.92, fresnel);
  
  // Soft outer fade for organic feel
  float dist = length(pos);
  alpha *= smoothstep(1.0, 0.8, dist);

  fragColor = vec4(col, alpha);
}
`;

function createShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Shader compile error:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext, vs: WebGLShader, fs: WebGLShader) {
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error("Program link error:", gl.getProgramInfoLog(prog));
    return null;
  }
  return prog;
}

interface LiquidGlassOrbProps {
  svgPath?: string;
}

export function LiquidGlassOrb(_props: LiquidGlassOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const glRef = useRef<{
    gl: WebGL2RenderingContext;
    program: WebGLProgram;
    uTime: WebGLUniformLocation;
    uResolution: WebGLUniformLocation;
    uMouse: WebGLUniformLocation;
  } | null>(null);
  const startTime = useRef(performance.now());
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    const size = 328; // render at 2x for 164px display
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) {
      console.error("WebGL2 not supported");
      return;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = createProgram(gl, vs, fs);
    if (!program) return;

    // Full-screen quad
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.useProgram(program);

    glRef.current = {
      gl,
      program,
      uTime: gl.getUniformLocation(program, "uTime")!,
      uResolution: gl.getUniformLocation(program, "uResolution")!,
      uMouse: gl.getUniformLocation(program, "uMouse")!,
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform2f(glRef.current.uResolution, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    init();

    // Track mouse position across the entire window, normalized to -1..1
    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1), // flip Y for GL coords
      };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      const ctx = glRef.current;
      if (!ctx) return;
      const { gl, uTime, uMouse } = ctx;

      // Smooth lerp toward target for fluid feel
      const lerp = 0.06;
      mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * lerp;
      mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * lerp;

      const elapsed = (performance.now() - startTime.current) / 1000;
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouseCurrent.current.x, mouseCurrent.current.y);

      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [init]);

  return (
    <div className="relative w-[164px] h-[164px]">
    </div>
  );
}