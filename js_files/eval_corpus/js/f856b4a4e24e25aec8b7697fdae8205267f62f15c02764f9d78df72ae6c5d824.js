
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3 ?? a3;
FuzzerInjectionPoint(3);
    const t1 = Array();
FuzzerInjectionPoint(4);
    t1[103] = -0.0;
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0(v9, v9, f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);