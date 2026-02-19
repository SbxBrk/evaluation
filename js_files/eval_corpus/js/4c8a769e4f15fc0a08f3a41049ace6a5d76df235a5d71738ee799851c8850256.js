
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(129);

const v5 = [9007199254740992,v2,9007199254740992,-65536];

const v6 = { __proto__: v5 };

const t3 = this.Float16Array;

const v9 = new t3(v6);

v9.toSorted();