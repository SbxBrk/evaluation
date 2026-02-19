
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return Math.sinh(!1.6710327459404571e+308);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0(f0, f0(), f0);
FuzzerInjectionPoint(5);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);