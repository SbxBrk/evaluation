
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];

const v1 = { __proto__: v0 };

v1[1] = v1;

const t3 = this.Float16Array;

const v4 = new t3(v1);

v4.toSorted();