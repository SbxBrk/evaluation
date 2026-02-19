
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
const v3 = /W/dsgi;
FuzzerInjectionPoint(3);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    const v8 = a7.dotAll;
FuzzerInjectionPoint(6);
    typeof v8 === "function";
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(v3, v3);
FuzzerInjectionPoint(10);
f5(-1, 9);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(v4, v2);
FuzzerInjectionPoint(13);