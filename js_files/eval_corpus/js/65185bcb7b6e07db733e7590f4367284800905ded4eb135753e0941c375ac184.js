
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [10,0,13,12897,-4096];

for (let v3 = 0; v3 < 5; v3++) {

    delete v1[v3];

    v1[256] = 256;

}

const v5 = { __proto__: v1 };

v5.push(Uint8Array);

const t6 = this.Float16Array;

const v9 = new t6(v5);

v9.toSorted();