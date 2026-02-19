
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function* f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
        yield 90;
FuzzerInjectionPoint(5);
        yield 8.862371043647107e+307;
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
    return f5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);