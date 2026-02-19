
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(43);

const v6 = [10,0,13,12897,-4096];

v6[129] = 536870887;

const v7 = { ...v2, __proto__: v6, ..."PI" };

v7.push(Uint8Array);

const t4 = this.Float16Array;

const v11 = new t4(v7);

v11.toSorted();