
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = Math.constructor;
FuzzerInjectionPoint(3);
    const v6 = v5(v5, v5);
FuzzerInjectionPoint(4);
    const v7 = v6?.__defineGetter__;
FuzzerInjectionPoint(5);
    const t3 = Array();
FuzzerInjectionPoint(6);
    t3.length %= ("boolean").length;
FuzzerInjectionPoint(7);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);