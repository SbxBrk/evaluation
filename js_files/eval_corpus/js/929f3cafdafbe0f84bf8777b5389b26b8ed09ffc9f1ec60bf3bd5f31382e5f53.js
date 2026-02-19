
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    new WeakMap();
FuzzerInjectionPoint(3);
    yield 8.862371043647107e+307;
FuzzerInjectionPoint(4);
    return -1000.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);