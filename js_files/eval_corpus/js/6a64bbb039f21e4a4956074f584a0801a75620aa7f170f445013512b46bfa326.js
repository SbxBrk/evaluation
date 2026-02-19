
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(16);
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
f3(f3, Float32Array);
FuzzerInjectionPoint(9);
v2.toString = f3;
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(16, f3);
FuzzerInjectionPoint(13);