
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
    const v6 = a4.flags;
FuzzerInjectionPoint(6);
    v6.codePointAt(v6);
FuzzerInjectionPoint(7);
    a5.f;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(v1, v1);
FuzzerInjectionPoint(10);
f3(v0.__proto__, f3);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(v2, v0);
FuzzerInjectionPoint(13);