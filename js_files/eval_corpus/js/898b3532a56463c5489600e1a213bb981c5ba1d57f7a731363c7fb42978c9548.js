
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Array(Array);
FuzzerInjectionPoint(3);
    try { v2.forEach(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v4 = { __proto__: v2 };
FuzzerInjectionPoint(5);
    v2.forEach(Array);
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const t7 = f0();
FuzzerInjectionPoint(9);
t7();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);