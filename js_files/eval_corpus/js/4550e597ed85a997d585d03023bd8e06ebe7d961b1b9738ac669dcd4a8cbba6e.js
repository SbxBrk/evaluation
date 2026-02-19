
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = a5;
FuzzerInjectionPoint(4);
    %OptimizeMaglevOnNextCall(F0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(7);
const v7 = new F0();
FuzzerInjectionPoint(8);
const v8 = new F0(v6, F0, v6, v7);
FuzzerInjectionPoint(9);
v8.f = v8;
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);