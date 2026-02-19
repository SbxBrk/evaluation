
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ([-865879.4747004735]).fill;
FuzzerInjectionPoint(3);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0, f0, f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);