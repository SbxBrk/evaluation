
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = d8.test;

    const t2 = v2.FastCAPI;

    const v4 = new t2();

    v4.clamp_compare_u64();

    return v2;

}

f0();

%PrepareFunctionForOptimization(f0);

%OptimizeMaglevOnNextCall(f0);

f0();