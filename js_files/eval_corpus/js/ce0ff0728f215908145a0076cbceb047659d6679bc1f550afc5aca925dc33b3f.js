
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v3 = a1.isPrototypeOf(a1);

    const t1 = d8.test.FastCAPI;

    const v7 = new t1();

    try { v7.add_all_uint64_typed_array(); } catch (e) {}

    v7.e = v7;

    let v9;

    try { v9 = v7.add_all_uint64_typed_array(d8, a2, v3, a1); } catch (e) {}

    return v9;

}

f0(f0);

class C11 {

    constructor(a13, a14) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

const v16 = new C11(f0, C11);

new C11(C11, v16);