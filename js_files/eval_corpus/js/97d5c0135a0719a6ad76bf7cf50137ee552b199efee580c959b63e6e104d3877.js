
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return constructor().parseInt(undefined, NaN);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2();
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);