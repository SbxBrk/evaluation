
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /QL(a)\1([^123]ab|c)/vgi;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = { 2: Float32Array, 105: v0 };
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1(f1, f1, f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v0, v7, v7);
FuzzerInjectionPoint(10);