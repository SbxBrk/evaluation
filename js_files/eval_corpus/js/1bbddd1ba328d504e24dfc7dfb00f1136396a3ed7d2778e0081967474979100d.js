
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(F1, Symbol.hasInstance, { value: C0 });
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        F1 instanceof F1;
FuzzerInjectionPoint(10);
    } catch(e8) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return Symbol;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6();