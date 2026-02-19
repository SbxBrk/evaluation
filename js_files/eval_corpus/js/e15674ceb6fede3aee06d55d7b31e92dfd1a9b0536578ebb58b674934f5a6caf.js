
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Number[Symbol.matchAll];
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f1(Number, f1, Number);
FuzzerInjectionPoint(6);
f1(v8, Number, v8);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(f1, v8, Number);
FuzzerInjectionPoint(9);