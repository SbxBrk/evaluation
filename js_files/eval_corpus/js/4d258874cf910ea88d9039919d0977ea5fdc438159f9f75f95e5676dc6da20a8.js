
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [10,0,13,12897,-4096];

v2[129] = 536870887;

const v3 = { __proto__: v2 };

v3.unshift(536870887);

v3.push(Uint8Array);

const t3 = this.Float16Array;

const v8 = new t3(v3);

v8.toSorted();