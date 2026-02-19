
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    a1.isPrototypeOf();

    const v6 = d8.test;

    const t3 = v6.FastCAPI;

    const v8 = new t3();

    try { v8.sum_uint64_as_bigint(v6, -4294967295); } catch (e) {}

    return f0;

}

f0(f0);

class C11 {

    constructor(a13, a14) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

const v16 = new C11(C11, C11);

new C11(v16, C11);