
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();

const v4 = new Uint16Array(102);

const v5 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];

const v6 = { __proto__: v5, ...v4 };

v6[2] = v1;

v6[1] = v6;

const v8 = this.Float16Array;

v5[73] = v5;

const v9 = new v8(v6);

v9.toSorted();