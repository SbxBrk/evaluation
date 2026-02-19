
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    a1.isPrototypeOf();

    const t1 = d8.test.FastCAPI;

    const v7 = new t1();

    return v7.enforce_range_compare_i64();

}

const v9 = f0(f0);

class C10 {

    constructor(a12, a13) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

new C10(f0, C10);

new C10(v9, f0);