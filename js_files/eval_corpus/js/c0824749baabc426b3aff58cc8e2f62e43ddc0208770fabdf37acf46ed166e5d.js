
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [10,0,13,12897,-4096];

v2[129] = 536870887;

for (let v4 = 0; v4 < 5; v4++) {

    delete v2[v4];

    v2[256] = 256;

}

const v6 = { __proto__: v2 };

v6.push(Uint8Array);

const t7 = this.Float16Array;

const v10 = new t7(v6);

v10.toSorted();