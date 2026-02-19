
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array([2147483649,2119453894,990227971,268435440,10]);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return Uint32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f5();
FuzzerInjectionPoint(6);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
new Date(3127, 3127);
FuzzerInjectionPoint(10);