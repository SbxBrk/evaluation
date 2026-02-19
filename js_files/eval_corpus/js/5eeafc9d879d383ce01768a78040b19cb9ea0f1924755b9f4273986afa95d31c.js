
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array.name;
FuzzerInjectionPoint(3);
    const v7 = Array();
FuzzerInjectionPoint(4);
    try { v7.findLast(v5, a2); } catch (e) {}
FuzzerInjectionPoint(5);
    v7[103] = -0.0;
FuzzerInjectionPoint(6);
    return -0.0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0, f0, f0());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);