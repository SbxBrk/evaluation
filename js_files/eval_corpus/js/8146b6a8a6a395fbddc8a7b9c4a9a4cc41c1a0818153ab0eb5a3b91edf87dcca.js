
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(2);

v2[1] = v2;

class C3 {

    constructor(a5, a6) {

        const t4 = constructor().Float16Array;

        new t4(a6);

    }

}

const v11 = new C3(C3, v2);

const t9 = v11.constructor;

new t9(v11, v2);