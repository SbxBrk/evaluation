
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = d8.test.FastCAPI;

    const v7 = new v6();

    v7.add_all_no_options(f0, a1, a1, v6, v6, v7);

    return f0;

}

const v9 = f0(f0, f0, f0);

f0(v9, v9, v9);

%OptimizeFunctionOnNextCall(f0);

f0();