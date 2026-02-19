
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = /abc?/musg;
FuzzerInjectionPoint(2);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    try { a6(); } catch (e) {}
FuzzerInjectionPoint(5);
    a6.e = a6;
FuzzerInjectionPoint(6);
    "string" + ("0").__proto__;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(v3);
FuzzerInjectionPoint(9);
f5(v3);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(11);
f5(v4);
FuzzerInjectionPoint(12);