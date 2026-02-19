
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function f0(a1) {
FuzzerInjectionPoint(3);
        return this.isNaN(this?.Date);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
    f0(f0);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);