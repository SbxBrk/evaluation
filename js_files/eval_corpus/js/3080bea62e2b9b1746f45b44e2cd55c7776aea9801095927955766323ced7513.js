
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -2.220446049250313e-16 >>> -2.220446049250313e-16;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    Number.parseInt(v1, v1);
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f2(-2.220446049250313e-16, f2);
FuzzerInjectionPoint(7);
f2(v7, v7);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(-2.220446049250313e-16, v7);
FuzzerInjectionPoint(10);