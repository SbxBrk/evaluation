
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    v2[10] >>>= 256;
FuzzerInjectionPoint(4);
    return Float32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(10);
FuzzerInjectionPoint(7);
f4(Float32Array);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);