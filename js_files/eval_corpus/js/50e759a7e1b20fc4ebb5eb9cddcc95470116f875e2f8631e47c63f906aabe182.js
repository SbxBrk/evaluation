
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    this.unescape(this, f0);
FuzzerInjectionPoint(3);
    return this;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v4);
FuzzerInjectionPoint(9);