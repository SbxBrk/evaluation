
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = d8.test.FastCAPI;

    const v7 = new t1();

    v7.overloaded_add_all_32bit_int_no_sig();

    return f0;

}

f0(f0, f0, f0);

f0();

%OptimizeFunctionOnNextCall(f0);

f0();