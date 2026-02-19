
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v7 = new SharedArrayBuffer(1, { maxByteLength: 1024 });

const v8 = new v3(v7);

const v9 = { ...v8 };