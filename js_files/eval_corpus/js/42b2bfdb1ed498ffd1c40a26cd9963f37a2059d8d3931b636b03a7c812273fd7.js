
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v3 = -14;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    return Math.cosh(v3 / v3);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0();
FuzzerInjectionPoint(7);
f0(v7);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v7);
FuzzerInjectionPoint(10);