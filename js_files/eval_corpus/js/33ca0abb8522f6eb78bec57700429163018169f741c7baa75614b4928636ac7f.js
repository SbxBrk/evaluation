
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {

    using v5 = {};

    yield* a3;

    return v5;

}

f0(f0, f0(f0, f0, f0), f0);

%OptimizeFunctionOnNextCall(f0);

f0(f0, f0, f0);