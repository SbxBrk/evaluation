
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);

const v5 = new Uint16Array(102);

const v6 = { __proto__: v2, ...v5 };

v6[1] = v6;

const t4 = this.Float16Array;

const v9 = new t4(v6);

v9.toSorted();