function perlinNoise(x, y, seed = 0, scale = 1) {
    // Simple hash function for repeatable gradients
    function hash(ix, iy) {
        let h = ix * 374761393 + iy * 668265263 + seed * 98764321;
        h = (h ^ (h >> 13)) * 1274126177;
        h ^= h >> 16;
        return h >>> 0;
    }

    // Gradient vector from hash (angle)
    function gradient(ix, iy) {
        const h = hash(ix, iy);
        const angle = (h % 360) * (Math.PI / 180);
        return { x: Math.cos(angle), y: Math.sin(angle) };
    }

    // Dot product of gradient vector and distance vector
    function dotGridGradient(ix, iy, x, y) {
        const grad = gradient(ix, iy);
        const dx = x - ix;
        const dy = y - iy;
        return dx * grad.x + dy * grad.y;
    }

    // Smooth interpolation function
    function smoothstep(t) {
        return t * t * (3 - 2 * t);
    }

    // Linear interpolation
    function lerp(a, b, t) {
        return a + t * (b - a);
    }

    // Scale inputs by frequency
    x *= scale;
    y *= scale;

    const x0 = Math.floor(x);
    const x1 = x0 + 1;
    const y0 = Math.floor(y);
    const y1 = y0 + 1;

    const sx = smoothstep(x - x0);
    const sy = smoothstep(y - y0);

    const n0 = dotGridGradient(x0, y0, x, y);
    const n1 = dotGridGradient(x1, y0, x, y);
    const ix0 = lerp(n0, n1, sx);

    const n2 = dotGridGradient(x0, y1, x, y);
    const n3 = dotGridGradient(x1, y1, x, y);
    const ix1 = lerp(n2, n3, sx);

    const value = lerp(ix0, ix1, sy);

    // Normalize to [0, 1]
    return (value + 1) / 2;
}
