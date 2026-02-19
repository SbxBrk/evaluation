
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date % Date;

function f2(a3, a4) {

    a3.isPrototypeOf();

    const t2 = d8.test.FastCAPI;

    const v9 = new t2();

    v9.enforce_range_compare_i64(a3, v1);

    return v9;

}

const v11 = f2(f2);

class C12 {

    constructor(a14, a15) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f2);

    }

    e = f2;

}

const v17 = new C12(f2, v11);

new C12(v17, v17);