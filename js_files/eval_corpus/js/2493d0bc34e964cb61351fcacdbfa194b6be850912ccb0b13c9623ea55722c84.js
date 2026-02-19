
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v9 = -a6;
FuzzerInjectionPoint(4);
        v9 < v9;
FuzzerInjectionPoint(5);
        return f5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f5(4);
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
    return 4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);