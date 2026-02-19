
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-9223372036854775808n | 2n;
FuzzerInjectionPoint(2);
const v3 = /abc?/musg;
FuzzerInjectionPoint(3);
const v4 = /W/dsgi;
FuzzerInjectionPoint(4);
const v5 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    const v9 = a7.flags;
FuzzerInjectionPoint(7);
    v9 < v9;
FuzzerInjectionPoint(8);
    return 2n;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6(v4);
FuzzerInjectionPoint(11);
f6(v3);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(13);
f6(v5);
FuzzerInjectionPoint(14);