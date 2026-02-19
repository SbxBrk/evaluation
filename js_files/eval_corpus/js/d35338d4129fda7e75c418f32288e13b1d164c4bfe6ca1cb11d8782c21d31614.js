
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f1();
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v10 = Array();
FuzzerInjectionPoint(7);
    v10.push(255);
FuzzerInjectionPoint(8);
    try { v10.find(v4); } catch (e) {}
FuzzerInjectionPoint(9);
    const t8 = Array();
FuzzerInjectionPoint(10);
    t8[103] = -0.0;
FuzzerInjectionPoint(11);
    return 255;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(f5(), f5, f5);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5(255, f1, 255);
FuzzerInjectionPoint(16);