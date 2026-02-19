
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [];
FuzzerInjectionPoint(3);
    try { v5.findIndex(Float32Array); } catch (e) {}
FuzzerInjectionPoint(4);
    return Float32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1(f1, f1, Float32Array);
FuzzerInjectionPoint(7);
const v8 = f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v7, Float32Array, v8);
FuzzerInjectionPoint(10);