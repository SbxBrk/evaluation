
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = a5.flags;
FuzzerInjectionPoint(5);
    const v9 = ({ 105: Set })[105];
FuzzerInjectionPoint(6);
    try { v9.apply(v7, a5); } catch (e) {}
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(-4294967295n);
FuzzerInjectionPoint(10);
f4(v2);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v3);
FuzzerInjectionPoint(13);