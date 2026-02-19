
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    a1.isPrototypeOf();

    class C4 {

    }

    const t4 = d8.test.FastCAPI;

    const v8 = new t4();

    v8.e = v8;

    try { v8.add_all_uint64_typed_array(C4); } catch (e) {}

    return a2;

}

const v10 = f0(f0);

class C11 {

    constructor(a13, a14) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

const v16 = new C11(C11, f0);

new C11(v16, v10);