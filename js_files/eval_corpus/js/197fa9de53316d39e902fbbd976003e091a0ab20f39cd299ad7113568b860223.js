
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = /abc?/musg;
FuzzerInjectionPoint(3);
const v2 = /W/dsgi;
FuzzerInjectionPoint(4);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f7(a8, a9) {
FuzzerInjectionPoint(9);
    a9[0] = v0;
FuzzerInjectionPoint(10);
    const v10 = { 105: a8 };
FuzzerInjectionPoint(11);
    const v11 = v10[105];
FuzzerInjectionPoint(12);
    v11[0] = v11;
FuzzerInjectionPoint(13);
    Object.defineProperty(v11, "constructor", { enumerable: true, value: f4 });
FuzzerInjectionPoint(14);
    return v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7(v2, v2);
FuzzerInjectionPoint(17);
f7(v1.__proto__, f7);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(19);
f7(v3, v1);
FuzzerInjectionPoint(20);