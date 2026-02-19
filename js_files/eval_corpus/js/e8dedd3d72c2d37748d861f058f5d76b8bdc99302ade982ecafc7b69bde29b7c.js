
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [62911,-4294967296,21243,8,1300360407,550836206,-3,-15,-65537,257];

for (let v2 = 0; v2 < 5; v2++) {

    delete v0[v2];

    v0[256] = 256;

}

const v4 = { __proto__: v0 };

const t6 = this.Float16Array;

const v7 = new t6(v4);

v7.toSorted();