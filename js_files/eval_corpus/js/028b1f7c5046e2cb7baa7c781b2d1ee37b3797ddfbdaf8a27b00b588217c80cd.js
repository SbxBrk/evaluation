
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [10,0,13,12897,-4096];

v4[129] = 536870887;

for (let v6 = 0; v6 < 5; v6++) {

    delete v4[v6];

    v4[256] = 256;

}

const v8 = { __proto__: v4 };

v8.push(Uint8Array, v8, -15, 6);

const t7 = this.Float16Array;

const v12 = new t7(v8);

v12.toSorted();