
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const t1 = d8.test.FastCAPI;

    const v6 = new t1();

    return v6.clamp_compare_i64(v6, v6, a2, v6, v6);

}

const v8 = f0(f0, f0);

class C9 {

    constructor(a11, a12) {

        const t8 = this.e;

        const v14 = t8();

        %OptimizeFunctionOnNextCall(f0);

        f0(v14, C9);

    }

    e = f0;

}

new C9(v8, f0);