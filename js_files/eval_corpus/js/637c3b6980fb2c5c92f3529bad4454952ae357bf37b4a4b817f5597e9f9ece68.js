
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const v6 = new SharedArrayBuffer(257, { maxByteLength: 65537 });

const v8 = new Float64Array(v6);

v8[8] = v8;

const v9 = new v1(v6);

v9.set(v8);