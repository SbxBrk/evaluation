
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = d8.test;

    const t2 = v2.FastCAPI;

    const v4 = new t2();

    try { v4.sum_uint64_as_number(d8, v4); } catch (e) {}

    return v2;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();