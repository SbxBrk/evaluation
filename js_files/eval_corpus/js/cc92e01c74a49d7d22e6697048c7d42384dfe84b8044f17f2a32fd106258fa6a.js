
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer(43971, a3);
FuzzerInjectionPoint(3);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(4);
    try { v7.setFloat16(43971, 43971); } catch (e) {}
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f1(43971, f1);
FuzzerInjectionPoint(8);
const v10 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v9, v10);
FuzzerInjectionPoint(11);