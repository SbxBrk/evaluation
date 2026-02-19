
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(16, 16, 16);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    Date.UTC(16);
FuzzerInjectionPoint(4);
    v2[0] = -2;
FuzzerInjectionPoint(5);
    Date();
FuzzerInjectionPoint(6);
    return Float32Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(v2, v2);
FuzzerInjectionPoint(9);
f3(Float32Array, 16);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);