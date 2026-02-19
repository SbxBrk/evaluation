
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = /abc?/musg;
FuzzerInjectionPoint(2);
const v5 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f6(a7, a8) {
FuzzerInjectionPoint(4);
    a7.e = a7;
FuzzerInjectionPoint(5);
    const v9 = {};
FuzzerInjectionPoint(6);
    "string" + ("0").__proto__;
FuzzerInjectionPoint(7);
    v9[105];
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = v4.__proto__;
FuzzerInjectionPoint(11);
f6(v13);
FuzzerInjectionPoint(12);
f6(v13);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(v5);
FuzzerInjectionPoint(15);