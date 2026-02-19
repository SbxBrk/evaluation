
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v5 = { maxByteLength: 268435441 };

const v7 = new ArrayBuffer(1024, v5);

const v8 = new v2(v7);

v8.slice(v5, 1024, v7, 268435441);