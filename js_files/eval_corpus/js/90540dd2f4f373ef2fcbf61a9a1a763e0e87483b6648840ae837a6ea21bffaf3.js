
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3, a4) {

    let v5;

    try { v5 = a3(); } catch (e) {}

    a3.isPrototypeOf(v5);

    class C7 {

    }

    const t8 = d8.test.FastCAPI;

    const v11 = new t8();

    try { v11.enforce_range_compare_u64(-2147483649, C7); } catch (e) {}

    return -2147483649;

}

f2(f2);

class C14 {

    e = f2;

}

%OptimizeFunctionOnNextCall(f2);

const v15 = new C14();

v15.e(C1);