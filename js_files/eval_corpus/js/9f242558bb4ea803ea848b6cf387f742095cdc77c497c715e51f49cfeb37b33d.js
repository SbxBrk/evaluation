
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9007199254740992,-65536,9007199254740992,-65536];

v2[158] = v2;

const v3 = { __proto__: v2 };

v3.unshift(v2);

const t3 = this.Float16Array;

const v7 = new t3(v3);

v7.toSorted();