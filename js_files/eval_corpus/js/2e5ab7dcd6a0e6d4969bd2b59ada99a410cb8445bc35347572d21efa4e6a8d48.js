
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(4, 4, constructor, 4, 4).Float16Array;

const v4 = new t0(4);

new Int32Array(v4);