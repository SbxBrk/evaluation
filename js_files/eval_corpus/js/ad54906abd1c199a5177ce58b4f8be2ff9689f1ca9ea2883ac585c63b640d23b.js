
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v7 = new ArrayBuffer(257, { maxByteLength: 795 });

const v8 = new v2(v7);

const v10 = new Float64Array(v7);

v8.set(v10);