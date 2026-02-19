
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (Date) {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return Array(f1);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f1();
FuzzerInjectionPoint(6);
    f1();
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);