
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3.bind();
FuzzerInjectionPoint(3);
    const v7 = BigInt(-0.0);
FuzzerInjectionPoint(4);
    v7 & v7;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
const v10 = f0(v9, v9, v9);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v9, v10, v9);
FuzzerInjectionPoint(11);