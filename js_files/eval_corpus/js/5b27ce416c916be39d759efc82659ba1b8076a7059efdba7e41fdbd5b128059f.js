
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2;
FuzzerInjectionPoint(4);
    try { v2 = v0.atan2(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v4 = { __proto__: null, h: v2 };
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);