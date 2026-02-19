
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    a2--;
FuzzerInjectionPoint(3);
    return { f: a2 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f1(0.0);
FuzzerInjectionPoint(6);
f1(f1);
FuzzerInjectionPoint(7);
const v7 = /abc?/musg;
FuzzerInjectionPoint(8);
const v8 = /W/dsgi;
FuzzerInjectionPoint(9);
const v9 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    a11[6];
FuzzerInjectionPoint(12);
    a11.flags;
FuzzerInjectionPoint(13);
    return a11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f10(v5);
FuzzerInjectionPoint(16);
f10(v8);
FuzzerInjectionPoint(17);
f10(v7.__proto__);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(19);
f10(v9);
FuzzerInjectionPoint(20);