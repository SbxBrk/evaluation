
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Float16Array;

const v8 = new SharedArrayBuffer("255", { maxByteLength: 1024 });

const v9 = new v4(v8, 6);

v9.set(v9.toReversed());