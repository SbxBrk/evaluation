
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /W/dsgi;
FuzzerInjectionPoint(2);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v8 = ({ 105: a5 })[105];
FuzzerInjectionPoint(5);
    v8.constructor;
FuzzerInjectionPoint(6);
    v8 instanceof Int32Array;
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(4085n);
FuzzerInjectionPoint(10);
f4(v2);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v3);
FuzzerInjectionPoint(13);