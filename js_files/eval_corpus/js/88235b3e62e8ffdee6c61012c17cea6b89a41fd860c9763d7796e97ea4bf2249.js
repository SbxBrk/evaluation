
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(102);

const v3 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];

const v4 = { __proto__: v3, ...v2 };

v4[2] = v4;

v4[1] = v4;

const v6 = this.Float16Array;

v3[73] = v3;

const v7 = new v6(v4);

v7.toSorted();