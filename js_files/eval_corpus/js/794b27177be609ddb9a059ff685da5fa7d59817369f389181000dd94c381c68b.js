
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Math.expm1(-4294967295);
FuzzerInjectionPoint(3);
    class C4 {

    }
FuzzerInjectionPoint(5);
    try { C4.m(); } catch (e) {}
FuzzerInjectionPoint(6);
    v3 - v3;
FuzzerInjectionPoint(7);
    return v3;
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