
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a4.caller = a4;
FuzzerInjectionPoint(3);
    const v7 = Array();
FuzzerInjectionPoint(4);
    v7[103] = -1000.0;
FuzzerInjectionPoint(5);
    try { v7.forEach(a4); } catch (e) {}
FuzzerInjectionPoint(6);
    v7[103] = -0.0;
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f1(f1, f1, f1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(f1, f1, v10);
FuzzerInjectionPoint(12);