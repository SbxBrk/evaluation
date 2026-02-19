
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a5 ?? a5;
FuzzerInjectionPoint(6);
    const v7 = a4.flags;
FuzzerInjectionPoint(7);
    v7.codePointAt();
FuzzerInjectionPoint(8);
    v7.g = v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(v1);
FuzzerInjectionPoint(11);
f3(v0);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3(v2);
FuzzerInjectionPoint(14);