
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, constructor);

const v4 = v3.Float16Array;

const v7 = new SharedArrayBuffer(3, { maxByteLength: 3400 });

const v8 = new v4(v7);

v8.reverse(3, v8, v3, v7);