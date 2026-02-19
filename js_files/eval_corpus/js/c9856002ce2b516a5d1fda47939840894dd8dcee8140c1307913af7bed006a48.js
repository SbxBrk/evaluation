
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math.tanh(-Infinity);
FuzzerInjectionPoint(2);
const v3 = /abc?/musg;
FuzzerInjectionPoint(3);
const v4 = /W/dsgi;
FuzzerInjectionPoint(4);
const v5 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    a7.f = a8;
FuzzerInjectionPoint(7);
    const t6 = ({ 105: a7 })[105];
FuzzerInjectionPoint(8);
    t6.f = a7;
FuzzerInjectionPoint(9);
    v3.f;
FuzzerInjectionPoint(10);
    return v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(v4);
FuzzerInjectionPoint(13);
f6(v3.__proto__);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(15);
f6(v5);
FuzzerInjectionPoint(16);