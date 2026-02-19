
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [10,0,13,12897,-4096];

v1[129] = 536870887;

v1[256] = 256;

const v3 = { __proto__: v1 };

v3.reverse();

const t4 = this.Float16Array;

const v7 = new t4(v3);

v7.toSorted();