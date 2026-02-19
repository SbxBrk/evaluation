
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v5 = new t0(Uint8ClampedArray);

const v10 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });

const v11 = new Int32Array(v10);

v11.set(v5);