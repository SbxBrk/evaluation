
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array.isArray;
FuzzerInjectionPoint(3);
    try { new v3(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v5 = Array.isArray(1820);
FuzzerInjectionPoint(5);
    v5 && v5;
FuzzerInjectionPoint(6);
    return Array(1820).push();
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