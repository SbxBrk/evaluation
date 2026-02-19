
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = d8.test;

    const v4 = v3.FastCAPI;

    const v5 = new v4();

    v5.add_all_no_options(v5, v4, v4, f0);

    return v3;

}

f0(f0);

const v8 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(v8);