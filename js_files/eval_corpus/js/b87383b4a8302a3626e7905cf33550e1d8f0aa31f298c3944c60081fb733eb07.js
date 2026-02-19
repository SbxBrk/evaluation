
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v3 = new t0(4096);

v3[3530] = v3;

v3[706] = v3;

v3[820] = v3;

v3.toSorted();