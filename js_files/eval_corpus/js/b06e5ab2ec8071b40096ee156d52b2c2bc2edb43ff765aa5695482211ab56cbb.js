
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    a2.isPrototypeOf(a3);

    class C5 {

    }

    C5.name = C5;

    const v7 = d8.test;

    const t8 = v7.FastCAPI;

    const v9 = new t8();

    try { v9.add_all_uint64_typed_array(a3); } catch (e) {}

    let v11;

    try { v11 = v9.add_all_uint64_typed_array(C5); } catch (e) {}

    v11 ?? v11;

    return v7;

}

f1(f1);

class C14 {

    constructor(a16, a17) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f1);

    }

    e = f1;

}

const v19 = new C14();

v19.e(C0);