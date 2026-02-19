
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new F2(-1000000000.0);
FuzzerInjectionPoint(6);
const v6 = new F2(-2.220446049250313e-16);
FuzzerInjectionPoint(7);
v5[Symbol] = v6;
FuzzerInjectionPoint(8);