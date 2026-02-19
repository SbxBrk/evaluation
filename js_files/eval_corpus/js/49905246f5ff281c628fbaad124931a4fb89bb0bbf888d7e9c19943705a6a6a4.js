
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const t1 = d8.test.FastCAPI;

    const v5 = new t1();

    return v5.get_null_pointer();

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();