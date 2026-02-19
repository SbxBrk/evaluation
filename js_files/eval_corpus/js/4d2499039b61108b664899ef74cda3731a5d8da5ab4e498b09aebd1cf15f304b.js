
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,0,13,12897,-4096];

v0[90] = v0;

v0[4] = v0;

const v1 = { __proto__: v0 };

v1[3] = v1;

v1.unshift(v0);

const t5 = this.Float16Array;

const v5 = new t5(v1);

v5.toSorted();