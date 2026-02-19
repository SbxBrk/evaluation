
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [10,0,13,12897,-4096];

v4.shift();

v4[129] = 9;

const v6 = { 4: -30983, __proto__: v4, ..."PI" };

v6.push(Uint8Array);

const t4 = this.Float16Array;

const v10 = new t4(v6);

v10.toSorted();