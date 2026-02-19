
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
    const v6 = v1[v5];
FuzzerInjectionPoint(6);
    v5.charCodeAt(v1, v5, a4, v6, v1);
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f2.call(); } catch (e) {}
FuzzerInjectionPoint(10);
f2(v0);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(v1);
FuzzerInjectionPoint(13);