
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740992,-65536,9007199254740992,-65536];

const v4 = { __proto__: v3, ..."-1024" };

const t2 = this.Float16Array;

const v7 = new t2(v4);

v7.toSorted();