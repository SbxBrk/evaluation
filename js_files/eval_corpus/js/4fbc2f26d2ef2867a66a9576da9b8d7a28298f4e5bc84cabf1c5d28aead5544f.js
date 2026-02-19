
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const t1 = d8.test.FastCAPI;

    const v4 = new t1();

    v4.add_all_no_options();

    return f0;

}

f0();

const v7 = f0();

%OptimizeFunctionOnNextCall(v7);

v7();