
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3, a4) {

    a3.isPrototypeOf();

    class C6 {

    }

    const t6 = d8.test.FastCAPI;

    const v10 = new t6();

    v10.is_fast_c_api_object(-4294967297);

    try { v10.add_all_uint64_typed_array(a4); } catch (e) {}

    try { v10.add_all_uint64_typed_array(C6); } catch (e) {}

    return C6;

}

f2(f2);

class C15 {

    constructor(a17, a18) {

        try { this.e(a18); } catch (e) {}

        %OptimizeFunctionOnNextCall(f2);

    }

    e = f2;

}

const v20 = new C15();

v20.e(C1);