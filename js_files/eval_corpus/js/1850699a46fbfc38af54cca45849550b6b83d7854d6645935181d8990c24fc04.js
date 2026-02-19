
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
function f4() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        v3 instanceof v3;
FuzzerInjectionPoint(8);
    } catch(e6) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return F0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);