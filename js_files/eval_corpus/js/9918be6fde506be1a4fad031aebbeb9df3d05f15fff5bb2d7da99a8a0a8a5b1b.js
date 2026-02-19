
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const t1 = Array();
FuzzerInjectionPoint(3);
    t1[103] = -0.0;
FuzzerInjectionPoint(4);
    ++a3;
FuzzerInjectionPoint(5);
    return -Math.floor(a3);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v12 = f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0, v12, v12);
FuzzerInjectionPoint(11);