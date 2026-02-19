
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    %OptimizeFunctionOnNextCall(f0);

    class C3 {

    }

    const v5 = d8.test;

    const t5 = v5.FastCAPI;

    const v7 = new t5();

    try { v7.sum_int64_as_number(1.7976931348623157e+308, C3); } catch (e) {}

    return v5;

}

f0();

gc();

f0(gc);

f0(f0);