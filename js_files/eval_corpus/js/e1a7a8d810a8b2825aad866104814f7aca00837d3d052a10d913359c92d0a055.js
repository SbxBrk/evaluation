
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array, Int32Array);

const v4 = constructor().Float16Array;

const v9 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v10 = new v4(v9);

v10[3] = v10;

const t5 = v1.constructor;

new t5(v10);