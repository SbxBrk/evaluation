
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2?.call;
FuzzerInjectionPoint(3);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = Array();
FuzzerInjectionPoint(5);
    try { v7.toReversed(); } catch (e) {}
FuzzerInjectionPoint(6);
    try { v7.findIndex(f0, a1); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
const v11 = f0(f0, f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0, v10, v11);
FuzzerInjectionPoint(12);