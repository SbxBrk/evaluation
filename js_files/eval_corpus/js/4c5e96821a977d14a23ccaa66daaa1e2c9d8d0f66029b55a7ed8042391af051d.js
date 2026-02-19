
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [10,0,13,12897,-4096];

v3.shift();

v3[129] = -9223372036854775807;

const v5 = { __proto__: v3, ..."PI" };

v5.push(Uint8Array);

const t4 = this.Float16Array;

const v9 = new t4(v5);

v9.toSorted();