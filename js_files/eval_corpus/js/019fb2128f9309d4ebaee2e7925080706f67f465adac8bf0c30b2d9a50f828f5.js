
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    Object.defineProperty(a4, "f", { writable: true, configurable: true, enumerable: true, value: -1000000000000.0 });
FuzzerInjectionPoint(5);
    return v1.f;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = v1.__proto__;
FuzzerInjectionPoint(8);
f3(v7);
FuzzerInjectionPoint(9);
f3(v7);
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v2);
FuzzerInjectionPoint(12);