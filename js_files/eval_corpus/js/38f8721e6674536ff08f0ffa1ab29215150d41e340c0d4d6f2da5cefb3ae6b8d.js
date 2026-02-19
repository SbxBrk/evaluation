
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [10,0,13,12897,-4096];

v1[129] = 536870887;

let v2 = 256;

v2++;

for (let v4 = 0; v4 < 5; v4++) {

    delete v1[v4];

    v1[v2] = v2;

}

const v6 = { __proto__: v1 };

const t9 = this.Float16Array;

const v9 = new t9(v6);

v9.toSorted();