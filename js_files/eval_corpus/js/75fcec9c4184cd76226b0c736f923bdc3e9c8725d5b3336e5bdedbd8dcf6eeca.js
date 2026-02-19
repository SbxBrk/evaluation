
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9007199254740992,-65536,9007199254740992,-65536];

const v3 = { __proto__: v2 };

const t2 = this.Float16Array;

const v6 = new t2(v3);

v6.toSorted();