
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /W/dsgi;
FuzzerInjectionPoint(2);
const v1 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = a3.flags;
FuzzerInjectionPoint(5);
    return v5 > v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f2.call(); } catch (e) {}
FuzzerInjectionPoint(8);
f2(v0);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(v1);
FuzzerInjectionPoint(11);