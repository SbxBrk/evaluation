
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 & a3;
FuzzerInjectionPoint(3);
    const v6 = Array();
FuzzerInjectionPoint(4);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = !v4;
FuzzerInjectionPoint(6);
    return v8 && v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);