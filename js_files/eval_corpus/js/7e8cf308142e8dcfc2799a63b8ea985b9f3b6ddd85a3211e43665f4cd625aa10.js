
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = {};
FuzzerInjectionPoint(2);
v0.f = v0;
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = v0 || v0;
FuzzerInjectionPoint(5);
    const v3 = v2.f;
FuzzerInjectionPoint(6);
    try { v3(); } catch (e) {}
FuzzerInjectionPoint(7);
    v2.h = v2;
FuzzerInjectionPoint(8);
    v0--;
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);