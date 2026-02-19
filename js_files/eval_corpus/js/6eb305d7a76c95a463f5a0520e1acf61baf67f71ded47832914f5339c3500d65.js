
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = v1 ?? a4;
FuzzerInjectionPoint(4);
    v6[2] = v6;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(Float32Array, v1, Float32Array);
FuzzerInjectionPoint(8);
f2(v1, Float32Array, Float32Array);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);