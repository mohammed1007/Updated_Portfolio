import { glassMaterial } from './glassMaterial';

const { sin, cos, PI, hypot } = Math;
const TAU = 2 * PI;
const slices = 256, sides = 48, stride = 6;
const textureSize = 512;

function center(shape, t, phase) {
  if (shape === 0) {
    return [
      .249*(sin(t) + 2*sin(2*t)),
      .249*(cos(t) - 2*cos(2*t)),
      .297*sin(3*t + .19*sin(phase)),
      .193 + .026*cos(3*t + phase),
    ];
  }
  if (shape === 1) {
    const radius = .602 + .093*sin(t*5 + phase);
    return [
      radius*cos(t), radius*sin(t), .26*cos(5*t + phase),
      .207 + .045*sin(3*t - phase),
    ];
  }
  return [
    .734*sin(t), .415*sin(2*t), .308*cos(t),
    .183 + .042*sin(4*t + phase),
  ];
}

function topology() {
  const faces = new Uint16Array(6 * slices * sides);
  let n = 0;
  for (let i = 0; i < slices; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i*sides, b = (i+1)%slices*sides, k = (j+1)%sides;
      faces[n++] = a+j; faces[n++] = b+j; faces[n++] = a+k;
      faces[n++] = a+k; faces[n++] = b+j; faces[n++] = b+k;
    }
  }
  return faces;
}

// Sweep a fluted section around the closed curve. The two axes of each
// section are perpendicular to its tangent, including at overpasses.
function sculpt(out, shape, time, pitch, yaw, roll) {
  const phase = time * .62;
  const cx = cos(pitch), sx = sin(pitch), cy = cos(yaw), sy = sin(yaw);
  const cz = cos(roll), sz = sin(roll);
  for (let i = 0; i < slices; i++) {
    const t = TAU*i/slices;
    const [x,y,z,r] = center(shape,t,phase);
    const before = center(shape,t-.001,phase), after = center(shape,t+.001,phase);
    const dx = after[0]-before[0], dy = after[1]-before[1], dz = after[2]-before[2];
    const xy = hypot(dx,dy), len = hypot(xy,dz);
    const ax = -dy/xy, ay = dx/xy;
    const bx = -ay*dz/len, by = ax*dz/len, bz = xy/len;
    const spin = 2*t + .5*sin(3*t+phase) + phase*.44;
    for (let j = 0; j < sides; j++) {
      const angle = TAU*j/sides;
      const radius = r * (1 + .115*cos(2*angle+spin) + .018*sin(4*angle+spin));
      const a = radius*cos(angle), b = radius*sin(angle);
      const px = x + ax*a + bx*b, py = y + ay*a + by*b, pz = z + bz*b;
      const ry = cx*py-sx*pz, rz = sx*py+cx*pz, rx = cy*px+sy*rz;
      const index = (i*sides+j)*stride;
      out[index] = cz*rx-sz*ry;
      out[index+1] = sz*rx+cz*ry - (shape === 0 ? .027 : 0);
      out[index+2] = cy*rz-sy*px;
    }
  }
  // Central differences give continuous normals along both seams.
  for (let i = 0; i < slices; i++) {
    for (let j = 0; j < sides; j++) {
      const k = (i*sides+j)*stride;
      const a = ((i+1)%slices*sides+j)*stride, b = ((i+slices-1)%slices*sides+j)*stride;
      const c = (i*sides+(j+1)%sides)*stride, d = (i*sides+(j+sides-1)%sides)*stride;
      const ux = out[a]-out[b], uy = out[a+1]-out[b+1], uz = out[a+2]-out[b+2];
      const vx = out[c]-out[d], vy = out[c+1]-out[d+1], vz = out[c+2]-out[d+2];
      const nx = vy*uz-vz*uy, ny = vz*ux-vx*uz, nz = vx*uy-vy*ux;
      const length = hypot(nx,ny,nz) || 1;
      out[k+3] = nx/length; out[k+4] = ny/length; out[k+5] = nz/length;
    }
  }
}

const vertex = `
  attribute vec3 position, normal;
  varying vec3 n, p;
  void main(){
    n=normal;
    p=position;
    gl_Position=vec4(position.x,-position.y,-position.z,1.);
  }`;
const fragment = `
  precision highp float;
  varying vec3 n, p;
  uniform sampler2D studio;
  void main(){
    vec3 v=normalize(n);
    vec2 uv=v.xy*.499+.5;
    vec3 col=texture2D(studio,uv).rgb;
    float depth=smoothstep(-.59,.36,p.z);
    col*=.56+.51*depth;
    col+=vec3(.078,.045,.125)*smoothstep(-.4,.85,p.x-p.y*.3);
    gl_FragColor=vec4(col,1.);
  }`;

function graphics(gl, faces, pixels) {
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,code);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const indices = gl.createBuffer(), vertices = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,faces,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
  ['position','normal'].forEach((name, i) => {
    const loc = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,3,gl.FLOAT,false,stride*4,i*12);
  });
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,textureSize,textureSize,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(pixels.buffer));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.enable(gl.DEPTH_TEST);
  return {
    draw(mesh, size) {
      gl.viewport(0,0,size,size);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.DYNAMIC_DRAW);
      gl.drawElements(gl.TRIANGLES,faces.length,gl.UNSIGNED_SHORT,0);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      gl.deleteProgram(program);
    }
  };
}

// A small depth-buffer renderer keeps the same interaction when WebGL is disabled.
function software(ctx, faces, pixels) {
  let frame, depth;
  return {
    draw(mesh,size) {
      if (frame?.width !== size) {
        frame = ctx.createImageData(size,size);
        depth = new Float32Array(size*size);
      }
      depth.fill(-2);
      const data = frame.data;
      data.fill(0);
      for (let i = 0; i < mesh.length; i += stride) {
        mesh[i] = (1+mesh[i])*size*.5;
        mesh[i+1] = (1+mesh[i+1])*size*.5;
      }
      for (let f = 0; f < faces.length; f += 3) {
        const a = faces[f]*stride, b = faces[f+1]*stride, c = faces[f+2]*stride;
        const x = mesh[a], y = mesh[a+1], u = mesh[b]-x, v = mesh[b+1]-y;
        const s = mesh[c]-x, t = mesh[c+1]-y, det = u*t-v*s;
        if (det >= 0) continue;
        const left = Math.max(0,Math.ceil(x+Math.min(0,u,s)));
        const right = Math.min(size-1,x+Math.max(0,u,s));
        const bottom = Math.min(size-1,y+Math.max(0,v,t));
        for (let j = Math.max(0,Math.ceil(y+Math.min(0,v,t))); j <= bottom; j++) {
          for (let i = left; i <= right; i++) {
            const beta = ((i-x)*t-(j-y)*s)/det, gamma = ((j-y)*u-(i-x)*v)/det;
            const alpha = 1-beta-gamma;
            if (alpha < 0 || beta < 0 || gamma < 0) continue;
            const z = alpha*mesh[a+2]+beta*mesh[b+2]+gamma*mesh[c+2];
            const at = j*size+i;
            if (depth[at] >= z) continue;
            depth[at] = z;
            const nx = alpha*mesh[a+3]+beta*mesh[b+3]+gamma*mesh[c+3];
            const ny = alpha*mesh[a+4]+beta*mesh[b+4]+gamma*mesh[c+4];
            const tx = Math.floor((.5+.499*nx)*textureSize), ty = Math.floor((.5+.499*ny)*textureSize);
            const sample = (ty*textureSize+tx)*4;
            const value = Math.min(1.07,.85+.56*z);
            data[4*at] = pixels[sample]*value + 15*i/size;
            data[4*at+1] = pixels[sample+1]*value + 8*i/size;
            data[4*at+2] = pixels[sample+2]*value + 24*i/size;
            data[4*at+3] = 255;
          }
        }
      }
      ctx.putImageData(frame,0,0);
    },
    dispose() {},
  };
}

let material;
export function createSculpture(canvas) {
  const mesh = new Float32Array(slices*sides*stride);
  const faces = topology();
  material ??= glassMaterial(textureSize);
  const gl = canvas.getContext('webgl',{ antialias:true, alpha:true });
  const surface = gl ? graphics(gl,faces,material) : software(canvas.getContext('2d'),faces,material);
  return {
    interval: gl ? 1000/60 : 1000/26,
    resize(width) {
      const size = Math.min(gl ? 1440 : 740, Math.round(width*Math.max(1.2,window.devicePixelRatio)));
      if (canvas.width !== size) canvas.width = canvas.height = size;
    },
    render(shape,time,x,y) {
      const pitch = -.17 + .26*sin(.45*time) + y;
      const yaw = .26*cos(.38*time) + x;
      const roll = [-.28,.36,-.43][shape] + .18*sin(.33*time) + (shape === 1 ? time*.08 : 0);
      sculpt(mesh,shape,time,pitch,yaw,roll);
      surface.draw(mesh,canvas.width);
    },
    dispose: surface.dispose,
  };
}

