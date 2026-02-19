
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(111, { maxByteLength: 1073741824 });

const v6 = new Float64Array(v4);

v6[3] = v6;

const t3 = constructor(constructor, constructor, SharedArrayBuffer).Float16Array;

new t3(v6);