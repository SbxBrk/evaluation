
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
    const v7 = a4.flags.length;
FuzzerInjectionPoint(6);
    v7 >>> v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v1);
FuzzerInjectionPoint(9);
f3(v0);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v2);
FuzzerInjectionPoint(12);