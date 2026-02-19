
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v5 = Math.expm1(-4294967295);
FuzzerInjectionPoint(5);
    v5 - v5;
FuzzerInjectionPoint(6);
    Math.log2(v2);
FuzzerInjectionPoint(7);
    return v5;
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