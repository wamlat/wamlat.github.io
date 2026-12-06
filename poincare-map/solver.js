// Integrate the same trajectory and time interval as the project's C++ solver.
function computePoincareSection(a, b, c) {
  const dt = 0.01;
  const steps = 200000;
  const points = [];
  let x = 1;
  let y = 1;
  let z = 1;

  function velocity(x, y, z) {
    return [-y - z, x + a * y, b + z * (x - c)];
  }

  for (let step = 1; step < steps; step++) {
    const [dx1, dy1, dz1] = velocity(x, y, z);
    const [dx2, dy2, dz2] = velocity(
      x + 0.5 * dt * dx1,
      y + 0.5 * dt * dy1,
      z + 0.5 * dt * dz1
    );
    const [dx3, dy3, dz3] = velocity(
      x + 0.5 * dt * dx2,
      y + 0.5 * dt * dy2,
      z + 0.5 * dt * dz2
    );
    const [dx4, dy4, dz4] = velocity(x + dt * dx3, y + dt * dy3, z + dt * dz3);

    const nextX = x + (dt * (dx1 + 2 * dx2 + 2 * dx3 + dx4)) / 6;
    const nextY = y + (dt * (dy1 + 2 * dy2 + 2 * dy3 + dy4)) / 6;
    const nextZ = z + (dt * (dz1 + 2 * dz2 + 2 * dz3 + dz4)) / 6;
    const magnitude = Math.max(
      Math.abs(nextX),
      Math.abs(nextY),
      Math.abs(nextZ)
    );
    if (!Number.isFinite(magnitude) || magnitude > 1e10) {
      return { points, diverged: true };
    }

    // Interpolate x and z at each upward crossing of y = 0.
    if (y < 0 && nextY >= 0) {
      const fraction = -y / (nextY - y);
      points.push({
        x: x + fraction * (nextX - x),
        z: z + fraction * (nextZ - z),
      });
    }

    x = nextX;
    y = nextY;
    z = nextZ;
  }

  return { points, diverged: false };
}

// Use a worker on a web server. A local file can run the same solver directly.
function createPoincareSolver(onResult) {
  let worker = null;
  let requestId = 0;
  let parameters;

  if (location.protocol !== "file:" && typeof Worker !== "undefined") {
    worker = new Worker("solver-worker.js");
    worker.onmessage = ({ data }) => {
      if (data.id === requestId) onResult(data.section);
    };
    worker.onerror = () => {
      worker.terminate();
      worker = null;
      if (parameters) onResult(computePoincareSection(...parameters));
    };
  }

  return (a, b, c) => {
    parameters = [a, b, c];
    if (worker) {
      worker.postMessage({ id: ++requestId, parameters });
    } else {
      onResult(computePoincareSection(...parameters));
    }
  };
}
