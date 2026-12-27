// Draw from the two photos only while the CRT is changing channels.
export function createTuner(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: false })!;
  const { width, height } = canvas;
  const ink = getComputedStyle(canvas).getPropertyValue('--ink');
  ctx.imageSmoothingEnabled = false;
  let frame = 0;

  function strip(photo: HTMLImageElement, sourceY: number, y: number, rows: number, shift: number) {
    const x = Math.round(shift);
    ctx.drawImage(photo, 0, sourceY, width, rows, x, y, width, rows);
    if (x !== 0) {
      const wrap = x < 0 ? x + width : x - width;
      ctx.drawImage(photo, 0, sourceY, width, rows, wrap, y, width, rows);
    }
  }

  // Collapse the old signal to a bright line, then overshoot as the new one opens.
  function squeeze(from: HTMLImageElement, to: HTMLImageElement, t: number) {
    const opening = t > 0.36;
    const phase = (t - 0.36) / 0.64;
    const scale = opening
      ? 1 - Math.cos(phase * 10) * (1 - phase) ** 4
      : (1 - t / 0.36) ** 2;
    const h = Math.max(2, Math.round(height * scale));
    const stretch = Math.round(width * (1 - scale) * 0.18);
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(opening ? to : from, -stretch, (height - h) / 2, width + stretch * 2, h);
    if (h < 12) {
      ctx.fillStyle = 'white';
      ctx.fillRect(0, height / 2 - 1, width, 2);
    }
  }

  // Horizontal blocks lose sync independently, then snap back into place.
  function tear(from: HTMLImageElement, to: HTMLImageElement, t: number) {
    const strength = Math.sin(t * Math.PI);
    const tick = Math.floor(t * 12);
    for (let y = 0; y < height; ) {
      const rows = 2 + (y * 7 + tick * 3) % 19;
      const phase = Math.sin(y * 13 + tick * 29);
      const photo = t > 0.5 + phase * 0.28 ? to : from;
      strip(photo, y, y, rows, phase ** 5 * strength * width * 0.42);
      y += rows;
    }
  }

  // Roll the picture vertically with a rippling tracking error at the seam.
  function roll(from: HTMLImageElement, to: HTMLImageElement, t: number) {
    const seam = Math.round(height * (1 - Math.cos(t * Math.PI)) / 2);
    for (let y = 0; y < height; y++) {
      const distance = y - seam;
      const wave = Math.sin(distance / 9 + t * 16) * Math.exp(-Math.abs(distance) / 44);
      const shift = wave * width * 0.32 * Math.sin(t * Math.PI);
      strip(distance < 0 ? to : from, (distance + height) % height, y, 1, shift);
    }
    ctx.fillStyle = ink;
    ctx.fillRect(0, seam - 3, width, 6);
    ctx.fillStyle = 'white';
    ctx.fillRect(0, seam, width, 1);
  }

  const effects = [squeeze, tear, roll];

  function stop() {
    cancelAnimationFrame(frame);
    canvas.hidden = true;
  }

  function tune(from: HTMLImageElement, to: HTMLImageElement, index: number) {
    stop();
    if (!from.naturalWidth || !to.naturalWidth) return;
    const effect = effects[index % effects.length];
    const start = performance.now();
    canvas.hidden = false;
    function draw(now: number) {
      const progress = Math.max(0, (now - start) / 460);
      if (progress >= 1) {
        stop();
        return;
      }
      effect(from, to, progress);
      frame = requestAnimationFrame(draw);
    }
    draw(start);
  }

  return { tune, stop };
}
