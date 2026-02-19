
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function* f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        yield a7;
FuzzerInjectionPoint(4);
        yield 8.862371043647107e+307;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(7);
    return f4();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);