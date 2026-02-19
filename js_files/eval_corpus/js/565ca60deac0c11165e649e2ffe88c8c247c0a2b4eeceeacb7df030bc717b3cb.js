
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in "toTimeString") {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        Math.cbrt(f2);
FuzzerInjectionPoint(4);
        return "toTimeString";
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2();
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);