
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        this.isFinite();
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f2(f0);
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);