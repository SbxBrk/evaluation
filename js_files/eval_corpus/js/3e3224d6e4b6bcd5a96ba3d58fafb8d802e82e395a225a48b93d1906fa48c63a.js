
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = d8.test.FastCAPI;

    const v9 = new t1();

    return v9.clamp_compare_i32(162, 207, 207);

}

const v11 = f0();

%PrepareFunctionForOptimization(f0);

%OptimizeFunctionOnNextCall(f0);

f0(f0, v11, f0);