
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return this.isNaN(809);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
    f1();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);