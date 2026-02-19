
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    const v9 = Array();
FuzzerInjectionPoint(7);
    try { v9.find(v3); } catch (e) {}
FuzzerInjectionPoint(8);
    const t7 = Array();
FuzzerInjectionPoint(9);
    t7[103] = -0.0;
FuzzerInjectionPoint(10);
    return Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = f4();
FuzzerInjectionPoint(13);
const v15 = f4();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4(v15, f0, v14);
FuzzerInjectionPoint(16);