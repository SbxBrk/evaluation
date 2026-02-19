
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [10,0,13,12897,-4096];

v3[4] = v3;

v3[129] = 536870887;

const v4 = { __proto__: v3, ..."PI" };

v4.unshift(v3);

v4.push(Uint8Array);

const t4 = this.Float16Array;

const v9 = new t4(v4);

v9.toSorted();