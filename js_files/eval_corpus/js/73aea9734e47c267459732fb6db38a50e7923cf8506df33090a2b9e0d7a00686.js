
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (Date) {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        Symbol.for(a3) === Symbol.toPrimitive;
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f1(Date, f1(Date, f1, f1), f1);
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);