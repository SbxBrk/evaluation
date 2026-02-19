
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1);

const v4 = new Uint8ClampedArray(v2);

const t2 = constructor(SharedArrayBuffer, v4).Float16Array;

new t2(v4);