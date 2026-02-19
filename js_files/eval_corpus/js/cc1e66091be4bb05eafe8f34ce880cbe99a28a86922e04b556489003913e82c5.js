
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a5[238];
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(v1);
FuzzerInjectionPoint(9);
f4(v2);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4(v3);
FuzzerInjectionPoint(12);