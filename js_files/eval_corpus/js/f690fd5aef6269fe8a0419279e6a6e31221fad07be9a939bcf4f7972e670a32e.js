
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a6.__proto__;
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(v2, v2);
FuzzerInjectionPoint(9);
f4(v1, 536870888);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4(v3, v1);
FuzzerInjectionPoint(12);