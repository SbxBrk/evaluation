
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1;

v0++;

const v3 = new Float32Array(v0);

v3[1] = v3;

const v6 = constructor().Float16Array;

const v11 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v12 = new v6(v11);

v12.set(v3);