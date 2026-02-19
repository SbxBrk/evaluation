
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v6 = new Uint8ClampedArray(v4);

const t2 = constructor().Float16Array;

new t2(v6);