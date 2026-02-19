
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [27828,-65536,27828,-65536,27828];

const v3 = { __proto__: v2 };

v3[3] = v3;

const t3 = this.Float16Array;

const v6 = new t3(v3);

v6.toSorted();