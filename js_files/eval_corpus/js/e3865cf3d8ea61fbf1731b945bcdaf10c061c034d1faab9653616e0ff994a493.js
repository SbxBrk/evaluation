
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor);

const v2 = v1.Float16Array;

const v7 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v8 = new v2(v7);

v8.set(v8.toReversed(v1, constructor, v7, constructor, v8));