
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    Math.cosh(f0);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f0();
FuzzerInjectionPoint(6);
const v7 = f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(8);
f0(v7, f0, v6);
FuzzerInjectionPoint(9);
gc();
FuzzerInjectionPoint(10);
function F11(a13, a14) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C15 extends F11 {

}