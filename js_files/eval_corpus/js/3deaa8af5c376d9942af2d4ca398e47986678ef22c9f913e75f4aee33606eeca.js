
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 10 - 10;

const v4 = constructor(constructor, v1, constructor, 10).Float16Array;

const v9 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v10 = new v4(v9);

v10.indexOf(v1, 10);