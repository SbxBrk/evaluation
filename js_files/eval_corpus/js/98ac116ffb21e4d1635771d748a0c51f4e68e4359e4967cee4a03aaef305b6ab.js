
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-106952875,-65536,1024,-51628];

v1.unshift(48115);

const v3 = { __proto__: v1 };

const t3 = this.Float16Array;

const v6 = new t3(v3);

v6.toSorted();