
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = ~0.3617760400680782;
FuzzerInjectionPoint(3);
    const v7 = v6 || a2;
FuzzerInjectionPoint(4);
    Math.log1p(v6);
FuzzerInjectionPoint(5);
    0.3617760400680782 | v7;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
f0(v10, v10, v10);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);