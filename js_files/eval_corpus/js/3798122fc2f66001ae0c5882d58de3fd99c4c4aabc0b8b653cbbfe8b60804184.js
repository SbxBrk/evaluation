
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];

const v1 = { __proto__: v0 };

v1[1] = v1;

const v3 = this.Float16Array;

v0[73] = v0;

const v4 = new v3(v1);

v4.toSorted();