
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v2 = [10,0,13,12897,-4096];

for (let v4 = 0; v4 < 5; v4++) {

    delete v2[v4];

    v2[256] = 256;

}

const v6 = { __proto__: v2 };

v6.unshift(C0);

v6.push(Uint8Array);

const t8 = this.Float16Array;

const v11 = new t8(v6);

v11.toSorted();