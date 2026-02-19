
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:ab)/mi;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    Int32Array[2] = v0;
FuzzerInjectionPoint(4);
    Int32Array.d = Int32Array;
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);