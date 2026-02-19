
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-0.0).Float16Array;

const v6 = { maxByteLength: 1024 };

const v8 = new SharedArrayBuffer(9, v6);

const v9 = new v3(v8);

v9.fill(v6, v8).indexOf(-0.0);