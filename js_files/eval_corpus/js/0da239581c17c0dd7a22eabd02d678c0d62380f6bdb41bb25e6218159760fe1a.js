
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
    const v6 = { __proto__: v5 };
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(v0);
FuzzerInjectionPoint(9);
f2(v1.__proto__);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(v1);
FuzzerInjectionPoint(12);