
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function F2() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const t4 = d8.test.FastCAPI;

    const v7 = new t4();

    return v7.clamp_compare_u64(F2, v7, 10000);

}

class C9 {

    constructor(a11, a12) {

        %OptimizeFunctionOnNextCall(f0);

        f0();

    }

}

const v14 = new C9(C9, f0);

new C9(v14, f0);