
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [10,0,13,12897,-4096];

v2[129] = 536870887;

let v3 = 256;

v3--;

for (let v5 = 0; v5 < 5; v5++) {

    delete v2[v5];

    v2[v3] = v3;

}

const v7 = { __proto__: v2 };

v7.push(Uint8Array);

const t9 = this.Float16Array;

const v11 = new t9(v7);

v11.toSorted();