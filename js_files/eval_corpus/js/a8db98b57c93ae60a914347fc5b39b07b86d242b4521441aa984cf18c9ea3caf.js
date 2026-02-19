
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return -Math.cosh(Uint16Array.length);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v9 = f0();
FuzzerInjectionPoint(5);
const v10 = f0(v9, f0, v9);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0(v9, f0, v10);
FuzzerInjectionPoint(8);