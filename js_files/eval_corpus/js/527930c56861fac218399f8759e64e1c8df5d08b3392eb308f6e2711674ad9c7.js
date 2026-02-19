
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3) {
FuzzerInjectionPoint(2);
    yield* await -5;
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f1(-5, f1);
FuzzerInjectionPoint(6);
const v6 = f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v6, v5);
FuzzerInjectionPoint(9);