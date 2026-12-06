importScripts("solver.js");

self.onmessage = ({ data }) => {
  const section = computePoincareSection(...data.parameters);
  self.postMessage({ id: data.id, section });
};
