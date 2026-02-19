
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,0,13,12897,-4096];

v0[256] = 256;

const v2 = { __proto__: v0 };

const t3 = this.Float16Array;

const v5 = new t3(v2);

v5.toSorted();