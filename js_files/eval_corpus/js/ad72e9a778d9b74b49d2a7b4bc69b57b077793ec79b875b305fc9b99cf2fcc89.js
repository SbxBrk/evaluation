
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(64);

const v4 = this.Float16Array;

const v6 = new Float64Array(v2);

const v7 = new v4(v2);

v7.set(v6);