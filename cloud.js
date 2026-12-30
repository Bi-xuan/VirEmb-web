(() => {
  const view = document.querySelector('.cover');
  if (!view) return;
  const canvas = view.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const data = window.embryoPoints;
  const moved = new Set(data.moved);
  const buttons = view.querySelectorAll('[data-version]');
  let frame = 'final', yaw = 0, pitch = 0, drag = null;
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const scale = Math.min(w, h) / 815;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const pts = data[frame].map(([x,y,z],i) => {
      const u = x*cy-z*sy, v = x*sy+z*cy;
      return [u, y*cp-v*sp, y*sp+v*cp, moved.has(i)];
    }).sort((a,b) => a[2]-b[2]);
    ctx.clearRect(0,0,w,h);
    for (const [x,y,z,hot] of pts) {
      const depth = Math.min(1, Math.max(0,(z+360)/720));
      ctx.globalAlpha = hot ? .98 : .28 + .71*depth;
      ctx.fillStyle = hot ? '#ffad66' : (depth > .68 ? '#affff1' : '#50d3c8');
      ctx.beginPath();
      ctx.arc(w/2+x*scale,h/2-y*scale,(hot ? 6.6 : 2.6+3.4*depth)*scale,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 3);
    canvas.width = canvas.clientWidth*dpr;
    canvas.height = canvas.clientHeight*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw();
  }).observe(canvas);
  buttons.forEach(btn => btn.addEventListener('click', () => {
    frame = btn.dataset.version;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    view.querySelector('#points-score').textContent = frame === 'final' ? '69.57' : '67.30';
    view.querySelector('.score-caption').textContent = btn.textContent + ' submission · out of 100';
    draw();
  }));
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX,e.clientY,yaw,pitch];
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    yaw = drag[2] + (e.clientX - drag[0])*.009;
    pitch = drag[3] + (e.clientY - drag[1])*.009;
    draw();
  });
  canvas.addEventListener('lostpointercapture', () => drag = null);
  function reset() { yaw = pitch = 0; draw(); }
  view.querySelector('.reset-view').addEventListener('click',reset);
  canvas.addEventListener('keydown', e => {
    if (e.key === 'Home') reset();
    else if (e.key === 'ArrowUp') pitch -= .15;
    else if (e.key === 'ArrowDown') pitch += .15;
    else if (e.key === 'ArrowLeft') yaw -= .15;
    else if (e.key === 'ArrowRight') yaw += .15;
    else return;
    e.preventDefault();
    draw();
  });
})();
