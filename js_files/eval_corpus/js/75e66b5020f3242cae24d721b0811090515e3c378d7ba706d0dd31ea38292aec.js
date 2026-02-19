
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Uint32Array();
FuzzerInjectionPoint(3);
    const v7 = v5.values().next;
FuzzerInjectionPoint(4);
    try { v7.apply(v5, -2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f1(-2.220446049250313e-16, -2.220446049250313e-16);
FuzzerInjectionPoint(8);
f1(v9, -2.220446049250313e-16);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v9, v9);
FuzzerInjectionPoint(11);