
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = 887817.6743419173 + Math.fround(887817.6743419173);
FuzzerInjectionPoint(3);
    return v7 >= v7;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0, f0, f0);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);