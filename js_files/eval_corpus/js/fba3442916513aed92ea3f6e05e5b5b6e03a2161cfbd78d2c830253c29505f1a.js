
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3?.constructor;
FuzzerInjectionPoint(3);
    const v5 = a2?.call;
FuzzerInjectionPoint(4);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = Array();
FuzzerInjectionPoint(6);
    const v9 = v8.toReversed();
FuzzerInjectionPoint(7);
    try { v8.findIndex(f0); } catch (e) {}
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0, f0(f0, f0, f0), f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);