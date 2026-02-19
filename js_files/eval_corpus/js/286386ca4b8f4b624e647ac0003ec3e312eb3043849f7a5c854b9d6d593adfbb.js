
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-9223372036854775808,127,705,1723649939,-12,16,257,536870887];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v0++;
FuzzerInjectionPoint(4);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(5);
    return Int32Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);