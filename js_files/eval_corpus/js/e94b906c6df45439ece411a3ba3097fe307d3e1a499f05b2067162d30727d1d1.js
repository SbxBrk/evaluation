
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array(a2);
FuzzerInjectionPoint(3);
    v5[103] = f0;
FuzzerInjectionPoint(4);
    try { v5.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v7, f0, f0);
FuzzerInjectionPoint(11);