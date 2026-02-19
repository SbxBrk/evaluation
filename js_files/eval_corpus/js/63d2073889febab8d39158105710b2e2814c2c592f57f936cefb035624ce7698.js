
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    const v6 = d8.test.FastCAPI;

    const v7 = new v6();

    v7.clamp_compare_i64(v7, v7, a3);

    return v6;

}

class C9 {

    constructor(a11, a12) {

        this.e(a12, -5.0);

    }

    e = f1;

}

new C9(f1, -5.0);