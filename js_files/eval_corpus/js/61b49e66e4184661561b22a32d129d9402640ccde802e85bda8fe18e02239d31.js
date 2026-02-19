
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [10,0,13,12897,-4096];

v1[129] = -432659104;

v1[256] = 256;

const v3 = { __proto__: v1 };

const t4 = this.Float16Array;

const v6 = new t4(v3);

v6.toSorted();