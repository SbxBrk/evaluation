
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;

const v1 = ~v0;

const t1 = constructor(v0).Float16Array;

const v6 = new t1(Int32Array);

v6.indexOf(v1);