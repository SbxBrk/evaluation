
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(64);

const v3 = [10,0,13,12897,-4096];

v3[256] = 256;

const v5 = { __proto__: v3, ...v2 };

const t4 = this.Float16Array;

const v8 = new t4(v5);

v8.toSorted();