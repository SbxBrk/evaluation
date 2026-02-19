
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = Array(103);
FuzzerInjectionPoint(3);
    t1[103] = -0.0;
FuzzerInjectionPoint(4);
    --a3;
FuzzerInjectionPoint(5);
    return -Math.floor(a3);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
const v13 = f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v13, v13);
FuzzerInjectionPoint(11);