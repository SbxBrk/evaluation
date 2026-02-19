
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (16)[968];
FuzzerInjectionPoint(2);
function F3(a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(F3, Symbol.hasInstance, { value: v2 });
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    6 instanceof F3;
FuzzerInjectionPoint(8);
    return Symbol;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f8();
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);