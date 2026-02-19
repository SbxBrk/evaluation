
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(Int32Array).Float16Array;

const v4 = new t0(Int32Array);

v4.includes(v4[2]);