
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F0();
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    return F0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3[Symbol.hasInstance] = f4;
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    v3 instanceof v3;
FuzzerInjectionPoint(11);
    return f9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9();
FuzzerInjectionPoint(14);
f9();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(16);
f9();
FuzzerInjectionPoint(17);