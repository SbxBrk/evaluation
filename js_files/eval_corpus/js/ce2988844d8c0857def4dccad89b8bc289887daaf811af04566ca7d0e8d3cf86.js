
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ([1024,3,53170])[1];
FuzzerInjectionPoint(3);
    v2 - v2;
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    try { v4.m(); } catch (e) {}
FuzzerInjectionPoint(6);
    v2 ** v2;
FuzzerInjectionPoint(7);
    return v4;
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