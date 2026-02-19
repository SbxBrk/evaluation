
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return undefined != (undefined >>> undefined);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0();
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);