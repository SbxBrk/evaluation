
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = f0.name;
FuzzerInjectionPoint(3);
    v3.replace();
FuzzerInjectionPoint(4);
    v3 == v3;
FuzzerInjectionPoint(5);
    const v6 = v3.localeCompare();
FuzzerInjectionPoint(6);
    v6 / v6;
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(f0, f0);
FuzzerInjectionPoint(13);