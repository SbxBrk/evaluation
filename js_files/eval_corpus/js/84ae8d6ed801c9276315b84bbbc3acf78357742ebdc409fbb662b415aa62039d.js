
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor).Float16Array;

const v5 = new v3(Float32Array);

const v9 = new SharedArrayBuffer(7, { maxByteLength: "4294967297" });

const v10 = new v3(v9);

v10.set(v5);