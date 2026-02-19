
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = d8.test.FastCAPI;

    const v7 = new t1();

    return v7.clamp_compare_i64(v7, a2);

}

const v9 = f0();

f0(v9, v9, f0);

%OptimizeFunctionOnNextCall(f0);

f0();