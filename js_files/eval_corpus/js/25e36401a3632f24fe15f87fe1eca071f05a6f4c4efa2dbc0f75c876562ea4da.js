
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function f0() {
FuzzerInjectionPoint(3);
        const v1 = {};
FuzzerInjectionPoint(4);
        try { v1.n(); } catch (e) {}
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
    f0();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);