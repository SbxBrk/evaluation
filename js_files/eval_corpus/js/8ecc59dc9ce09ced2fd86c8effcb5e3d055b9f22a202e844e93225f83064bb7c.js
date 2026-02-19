
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        a4 = typeof Math.log10(Math) === "symbol";
FuzzerInjectionPoint(4);
        a3[87] /= a3;
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
    f1(f0, f0);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);