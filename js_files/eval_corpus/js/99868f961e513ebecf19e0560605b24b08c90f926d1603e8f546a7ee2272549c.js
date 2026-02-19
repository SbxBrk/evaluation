
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
Int16Array.prototype = Int16Array;
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    7 | 7;
FuzzerInjectionPoint(5);
    const v8 = new Int16Array(7);
FuzzerInjectionPoint(6);
    v8 - v8[6];
FuzzerInjectionPoint(7);
    v8[6];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);