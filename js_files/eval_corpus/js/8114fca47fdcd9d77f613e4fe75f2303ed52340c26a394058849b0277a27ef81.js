
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /W/dsgi;
FuzzerInjectionPoint(2);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4.flags.charCodeAt();
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f3("object"); } catch (e) {}
FuzzerInjectionPoint(8);
f3(v1);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v2);
FuzzerInjectionPoint(11);