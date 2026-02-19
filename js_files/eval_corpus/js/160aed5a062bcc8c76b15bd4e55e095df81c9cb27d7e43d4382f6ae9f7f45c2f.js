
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
    try { v6.codePointAt(v0); } catch (e) {}
FuzzerInjectionPoint(7);
    v6 == v6;
FuzzerInjectionPoint(8);
    return v2;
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