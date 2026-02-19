
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    await a4;
FuzzerInjectionPoint(3);
    yield Set;
FuzzerInjectionPoint(4);
    return Set;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1.call();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);