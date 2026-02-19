
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(65535);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    v2[158] += 8;
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(f3());
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3(v2);
FuzzerInjectionPoint(9);