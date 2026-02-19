
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, "255", constructor, constructor).Float16Array;

const v7 = new SharedArrayBuffer("255", { maxByteLength: 1024 });

const v8 = new v3(v7);

v8.set(v8.toReversed());