
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4) {

    using v5 = "number";

    yield* a4;

    return v5;

}

f1();

f1();

%OptimizeFunctionOnNextCall(f1);

f1();