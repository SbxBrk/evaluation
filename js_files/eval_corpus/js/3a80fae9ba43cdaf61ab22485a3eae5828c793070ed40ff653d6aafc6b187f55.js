
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Math.fround(a3);
FuzzerInjectionPoint(3);
    return (887817.6743419173 + v6) >= v6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v9 = f0();
FuzzerInjectionPoint(6);
const v10 = f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v10, f0, v9);
FuzzerInjectionPoint(9);