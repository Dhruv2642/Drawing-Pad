const svg = document.getElementById('drawingArea');
const clearBtn = document.getElementById('clearBtn');

let isDrawing = false;
let currentPolyline = null;
const currentColor = '#667eea';

svg.addEventListener('mousedown', (e) => {
    isDrawing = true;
    currentPolyline = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'polyline'
    );
    currentPolyline.setAttribute('fill', 'none');
    currentPolyline.setAttribute('stroke', currentColor);
    currentPolyline.setAttribute('stroke-width', '3');
    currentPolyline.setAttribute('stroke-linecap', 'round');
    currentPolyline.setAttribute('stroke-linejoin', 'round');
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    currentPolyline.setAttribute('points', `${x},${y}`);
    svg.appendChild(currentPolyline);
});
svg.addEventListener('mousemove', (e) => {
    if (!isDrawing || !currentPolyline) return;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const points = currentPolyline.getAttribute('points');
    currentPolyline.setAttribute('points', `${points} ${x},${y}`);
});
svg.addEventListener('mouseup', () => {
    isDrawing = false;
    currentPolyline = null;
});
svg.addEventListener('mouseleave', () => {
    isDrawing = false;
    currentPolyline = null;
});
clearBtn.addEventListener('click', () => {
    svg.innerHTML = '';
});
