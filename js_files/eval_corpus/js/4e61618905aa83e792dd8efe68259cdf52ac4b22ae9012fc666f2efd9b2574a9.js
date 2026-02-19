
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = SuppressedError(a1);

    const v6 = { h: v5 };

    return f0;

}

f0();

f0();

gc();

%OptimizeFunctionOnNextCall(f0);

f0();