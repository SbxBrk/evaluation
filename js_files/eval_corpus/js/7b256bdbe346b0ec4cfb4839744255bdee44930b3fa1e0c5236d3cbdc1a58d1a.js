
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-330921396];
FuzzerInjectionPoint(2);
async function* f2(a3, a4) {
FuzzerInjectionPoint(3);
    yield* -5;
FuzzerInjectionPoint(4);
    yield* v0;
FuzzerInjectionPoint(5);
    return -5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
const v6 = f2(-5, -5);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(-5, v6);
FuzzerInjectionPoint(11);