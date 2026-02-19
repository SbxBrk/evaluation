
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor, constructor).Float16Array;

let v4 = 9;

v4--;

const v6 = new SharedArrayBuffer(v4);

const v7 = new v2(v6);

const v15 = {

    p(a9, a10, a11, a12) {

        const v14 = new Int32Array(v7);

        return v14;

    },

};

v15.p();