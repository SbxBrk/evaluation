
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a3.compile();
FuzzerInjectionPoint(5);
    const v7 = ({ 105: a3 })[105];
FuzzerInjectionPoint(6);
    v7.constructor();
FuzzerInjectionPoint(7);
    const v9 = !v7;
FuzzerInjectionPoint(8);
    v9 && v9;
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(v0);
FuzzerInjectionPoint(12);
f2(v0);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v1);
FuzzerInjectionPoint(15);