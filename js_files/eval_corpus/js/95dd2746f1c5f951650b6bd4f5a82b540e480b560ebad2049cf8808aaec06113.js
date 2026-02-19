
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(Int32Array, { maxByteLength: 862 });

const t1 = this.Float16Array;

const v7 = new t1(v4);

Object.entries(v7);