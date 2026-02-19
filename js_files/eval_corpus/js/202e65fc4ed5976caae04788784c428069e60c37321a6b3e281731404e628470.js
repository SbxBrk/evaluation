
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v5 = new t0(Float32Array);

const v9 = new SharedArrayBuffer(7, { maxByteLength: "4294967297" });

const v11 = new Int16Array(v9);

v11.set(v5);