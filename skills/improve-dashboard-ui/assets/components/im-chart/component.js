// im-chart: read one point at a time — pointer position or arrow keys move the
// dot and the tooltip; a polite live region announces the same value. The chart
// never animates on its own and never replays an entrance.
export default function initChart(root = document) {
  root.querySelectorAll('.im-chart[data-points]').forEach((fig) => {
    const points = JSON.parse(fig.dataset.points || '[]');
    const svg = fig.querySelector('svg');
    const dot = fig.querySelector('.im-chart__dot');
    const tip = fig.querySelector('.im-chart__tooltip');
    const live = fig.querySelector('.im-chart__live');
    if (!points.length || !svg || !dot) return;
    let i = points.length - 1;

    const show = (n) => {
      i = Math.max(0, Math.min(n, points.length - 1));
      const p = points[i];
      const vb = svg.viewBox.baseVal;
      const step = (vb.width - 16) / (points.length - 1);
      const x = 8 + step * i;
      const y = Number(dot.getAttribute('cy')) || 0;
      dot.setAttribute('cx', x);
      // keep the dot on the line: the path is the source of truth, so read its y at x
      const line = fig.querySelector('.im-chart__line');
      const len = line.getTotalLength();
      let lo = 0, hi = len;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2, pt = line.getPointAtLength(mid);
        if (pt.x < x) lo = mid; else hi = mid;
      }
      const onLine = line.getPointAtLength((lo + hi) / 2);
      dot.setAttribute('cy', onLine.y);
      const text = `${p.label}: ${p.value} ${fig.dataset.unit || ''}`.trim();
      if (live) live.textContent = text;
      if (tip) {
        tip.hidden = false;
        tip.textContent = text;
        const r = fig.getBoundingClientRect();
        const x = (onLine.x / vb.width) * r.width;
        const half = tip.offsetWidth / 2;
        // keep the tooltip inside the plot even at the first/last point
        tip.style.left = `${Math.max(half + 4, Math.min(x, r.width - half - 4))}px`;
        tip.style.top = `${(onLine.y / vb.height) * r.height}px`;
      }
    };

    fig.addEventListener('pointermove', (e) => {
      const r = svg.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * svg.viewBox.baseVal.width;
      const step = (svg.viewBox.baseVal.width - 16) / (points.length - 1);
      show(Math.round((x - 8) / step));
    });
    fig.addEventListener('pointerleave', () => { if (tip) tip.hidden = true; show(points.length - 1); });
    fig.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); show(i + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); show(i - 1); }
      if (e.key === 'Home') { e.preventDefault(); show(0); }
      if (e.key === 'End') { e.preventDefault(); show(points.length - 1); }
    });
    fig.addEventListener('focus', () => show(i));
    show(i);
  });
}
