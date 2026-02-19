
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4[105] = a4;
FuzzerInjectionPoint(5);
    a4.b = a4;
FuzzerInjectionPoint(6);
    return a4[105];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(Date);
FuzzerInjectionPoint(9);
f3(v1.__proto__);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v2);
FuzzerInjectionPoint(12);