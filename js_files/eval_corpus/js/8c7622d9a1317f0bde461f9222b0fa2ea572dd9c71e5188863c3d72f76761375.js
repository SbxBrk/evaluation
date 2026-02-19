
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v4 = d8.test.FastCAPI;

    const v5 = new v4();

    return v5.overloaded_add_all_32bit_int_no_sig(f0, v5, v4, f0);

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();