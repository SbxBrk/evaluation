
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { this.slice(f0, a1, this, this, this); } catch (e) {}
FuzzerInjectionPoint(3);
    return this;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f0(f0, f0, f0);
FuzzerInjectionPoint(6);
const v7 = f0(f0, v6, v6);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v7, f0, v7);
FuzzerInjectionPoint(9);