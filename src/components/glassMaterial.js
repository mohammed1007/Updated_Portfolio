const { sqrt, exp, sin, cos, max, min } = Math;
const band = (t, center, width) => exp(-(((t - center) / width) ** 2));
const clamp = x => min(1, max(0, x));

// Studio lights reflected and dispersed across a hemisphere of surface normals.
// Bake once so each pixel of the moving mesh needs just one texture lookup.
export function glassMaterial(size) {
  const pixels = new Uint8ClampedArray(size * size * 4);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const x = (col + .5) * 2 / size - 1;
      const y = (row + .5) * 2 / size - 1;
      const z = sqrt(max(0, 1 - x*x - y*y));
      const u = 2*x*z, v = 2*y*z, w = 2*z*z-1;
      const arc = v + .26*u + .17*w + .14*sin(4*u + w);
      const rim = 1 - z;
      const key = band(arc,-.54,.29) * (.38 + .62*clamp(.45-u));
      const edge = band(arc,-.71,.026) + .65*band(arc,-.64,.012);
      const strip = u-.24*v+.27*sin(w*2.6+v);
      const soft = band(strip,.65,.17) * clamp(.6-v);
      const spec = band(strip,.75,.025) * clamp(1-v) + band(strip,-.86,.06);
      const wave = z+.135*sin(5*x-2*y)+.08*cos(8*y+4*x);
      const cold = band(wave,.59,.18) + .8*band(arc,.67,.22);
      const violet = band(wave,.78,.14)*clamp(x+.72) + .65*band(arc,-.92,.2);
      const glow = band(arc,.45,.08)*clamp(u+.55) + band(wave,.24,.07);
      const light = .94*key+edge+1.4*soft+.94*spec+.83*glow+
        .73*band(z,.18,.065)+.87*band(z,.05,.027);
      const line = wave + .06*sin(9*u + 3*w);
      const hot = band(arc,.82,.07)*clamp(.5-u);
      const idx = 4*(row*size+col);
      pixels[idx]   = 6 + 200*light + 10*cold + 94*violet + 170*hot + 132*band(line,.48,.028) + 65*rim;
      pixels[idx+1] = 11 + 223*light + 70*cold + 50*violet + 107*hot + 142*band(line,.50,.03) + 57*rim;
      pixels[idx+2] = 26 + 249*light + 173*cold + 185*violet + 100*hot + 192*band(line,.52,.04) + 48*rim;
      pixels[idx+3] = 255;
    }
  }
  return pixels;
}
