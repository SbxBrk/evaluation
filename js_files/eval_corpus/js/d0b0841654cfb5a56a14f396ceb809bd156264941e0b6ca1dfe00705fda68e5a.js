
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Array(3);
FuzzerInjectionPoint(3);
    v7[103] = 3;
FuzzerInjectionPoint(4);
    try { v7.forEach(a4); } catch (e) {}
FuzzerInjectionPoint(5);
    v7[103] = -0.0;
FuzzerInjectionPoint(6);
    return 103;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f1(3, 3, 3);
FuzzerInjectionPoint(9);
f1(v10, v10, v10);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);