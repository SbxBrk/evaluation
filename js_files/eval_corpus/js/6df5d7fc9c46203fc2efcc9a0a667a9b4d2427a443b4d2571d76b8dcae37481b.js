
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new F1();
FuzzerInjectionPoint(5);
v4[Symbol.hasInstance] = Array;
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    v4 instanceof v4;
FuzzerInjectionPoint(8);
    return Symbol;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);