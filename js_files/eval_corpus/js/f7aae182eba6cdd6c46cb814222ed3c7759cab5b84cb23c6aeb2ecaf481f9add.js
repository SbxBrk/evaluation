
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = Array(a3);
FuzzerInjectionPoint(3);
    v6.unshift(a3);
FuzzerInjectionPoint(4);
    v6[103] = -0.0;
FuzzerInjectionPoint(5);
    return -0.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0();
FuzzerInjectionPoint(8);
const v10 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v10, f0, v9);
FuzzerInjectionPoint(11);