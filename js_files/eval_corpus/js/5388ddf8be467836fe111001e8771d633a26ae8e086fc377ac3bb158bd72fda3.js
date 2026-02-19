
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [10,0,13,12897,-4096];

v3[129] = 536870887;

for (let v5 = 0; v5 < 5; v5++) {

    delete v3[v5];

    v3[256] = 256;

}

const v7 = { __proto__: v3 };

v7.unshift(6);

v7.push(Uint8Array);

const t7 = this.Float16Array;

const v12 = new t7(v7);

v12.toSorted();