
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array();
FuzzerInjectionPoint(3);
    try { v5.findLast(); } catch (e) {}
FuzzerInjectionPoint(4);
    v5.findIndex(f0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v9 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v9, f0, v9);
FuzzerInjectionPoint(10);