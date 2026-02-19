
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a4[5] *= 527382.8268291543;
FuzzerInjectionPoint(3);
    const v6 = Array();
FuzzerInjectionPoint(4);
    v6[29] = v6;
FuzzerInjectionPoint(5);
    try { v6.forEach(a4); } catch (e) {}
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f1(f1, f1, f1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(f1, f1, v8);
FuzzerInjectionPoint(11);