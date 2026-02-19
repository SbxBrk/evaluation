
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-26272,-256,2,-724588982,0,1073741825];

v3.shift();

v3[129] = 536870887;

const v5 = { __proto__: v3, ..."PI" };

v5.push(Uint8Array);

const t4 = this.Float16Array;

const v9 = new t4(v5);

v9.toSorted();