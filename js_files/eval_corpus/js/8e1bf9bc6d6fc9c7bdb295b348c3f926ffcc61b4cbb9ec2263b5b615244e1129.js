
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(512);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    v2[4] ^= a5;
FuzzerInjectionPoint(4);
    return 512;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(f3(f3, f3), f3, f3);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3(512, f3, f3);
FuzzerInjectionPoint(9);