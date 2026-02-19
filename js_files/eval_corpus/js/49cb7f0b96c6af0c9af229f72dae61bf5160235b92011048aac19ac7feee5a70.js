
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 500476.0369026931 / 500476.0369026931;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    try { a7(); } catch (e) {}
FuzzerInjectionPoint(7);
    const v11 = Array(a7);
FuzzerInjectionPoint(8);
    v11.slice();
FuzzerInjectionPoint(9);
    v11.find(f5);
FuzzerInjectionPoint(10);
    const t7 = Array();
FuzzerInjectionPoint(11);
    t7[103] = v1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(f2, f5);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5(500476.0369026931, f5, f2);
FuzzerInjectionPoint(16);