
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    a1.isPrototypeOf(a2, a2, f0);

    const v6 = d8.test.FastCAPI;

    const v7 = new v6();

    try { v7.add_all_overload(d8); } catch (e) {}

    return v6;

}

f0(f0);

class C10 {

    constructor(a12, a13) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

new C10();

new C10(C10, f0);