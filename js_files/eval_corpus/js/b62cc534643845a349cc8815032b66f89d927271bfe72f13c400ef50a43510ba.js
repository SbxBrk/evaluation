
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    a1.isPrototypeOf(a2);

    class C4 {

    }

    const v6 = d8.test;

    const t5 = v6.FastCAPI;

    const v8 = new t5();

    try { v8.add_all_uint64_typed_array(C4); } catch (e) {}

    return v6;

}

f0(f0);

class C11 {

    constructor(a13, a14) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

new C11();

new C11();