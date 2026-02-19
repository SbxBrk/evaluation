
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [];
FuzzerInjectionPoint(3);
    const v4 = [f0,f0,f0];
FuzzerInjectionPoint(4);
    const v5 = v4.forEach;
FuzzerInjectionPoint(5);
    try { v5.apply(v3, v3); } catch (e) {}
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f0();
FuzzerInjectionPoint(9);
const v8 = f0(f0, f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v8, v7);
FuzzerInjectionPoint(12);