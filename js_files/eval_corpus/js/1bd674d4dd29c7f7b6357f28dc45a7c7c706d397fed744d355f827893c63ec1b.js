
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0(Float32Array);

const v8 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });

const v10 = new Float64Array(v8);

v10.set(v3);