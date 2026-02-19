
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-106952875,-65536,1024,-51628];

const v1 = { __proto__: v0 };

const t2 = this.Float16Array;

const v4 = new t2(v1);

v4.toSorted();