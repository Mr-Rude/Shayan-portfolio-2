// The full-quality AI films use HEVC (H.265), which needs about half the data of H.264.
// Browsers that cannot play it get the lighter H.264 file that phones use.
let hevc;
export function pickFilm(full, light) {
  if (hevc === undefined) {
    hevc = typeof document !== 'undefined'
      && document.createElement('video').canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"') !== '';
  }
  return hevc ? full : light;
}
