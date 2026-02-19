
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(4012, constructor, 4012).Float16Array;

const v7 = new SharedArrayBuffer(9, { maxByteLength: 4012 });

const v8 = new v3(v7);

const v11 = new Float64Array(1621);

v11.set(v8);