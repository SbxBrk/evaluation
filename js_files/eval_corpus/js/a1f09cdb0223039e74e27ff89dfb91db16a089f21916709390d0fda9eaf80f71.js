
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.constructor;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F0(F0);
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v4 instanceof v4;
FuzzerInjectionPoint(9);
    } catch(e7) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return F0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);