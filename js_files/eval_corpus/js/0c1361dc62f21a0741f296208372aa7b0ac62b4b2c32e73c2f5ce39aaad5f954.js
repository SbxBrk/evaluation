
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v5 = Array();
FuzzerInjectionPoint(4);
        v5[103] = -0.0;
FuzzerInjectionPoint(5);
        Math.log2(v5[7]);
FuzzerInjectionPoint(6);
        return Math;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);