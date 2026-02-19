
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    [Float32Array,[[[-2147483648,-1984445094,2064965042,-9223372036854775807,0,-1,9007199254740991,3]]]];
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1();
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);