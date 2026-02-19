
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(527, 527, 527);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    v2.byteLength /= 527;
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(f3, f3, 527);
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(f3, Int16Array, v2);
FuzzerInjectionPoint(10);