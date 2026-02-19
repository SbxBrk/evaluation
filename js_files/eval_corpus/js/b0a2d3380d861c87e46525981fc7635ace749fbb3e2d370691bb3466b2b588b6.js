
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ("function").slice("function", f0);
FuzzerInjectionPoint(3);
    const v3 = v2?.trimRight;
FuzzerInjectionPoint(4);
    try { v3("function", v3, v3, f0); } catch (e) {}
FuzzerInjectionPoint(5);
    v2 == v3;
FuzzerInjectionPoint(6);
    return f0;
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