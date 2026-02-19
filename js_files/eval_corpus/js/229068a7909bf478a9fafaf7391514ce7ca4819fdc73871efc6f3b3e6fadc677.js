
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array();
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    const v5 = v3[7];
FuzzerInjectionPoint(5);
    const v6 = v5 ?? v5;
FuzzerInjectionPoint(6);
    v6 ?? v6;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);