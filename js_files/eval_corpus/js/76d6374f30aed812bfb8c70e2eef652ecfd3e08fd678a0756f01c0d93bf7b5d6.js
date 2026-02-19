
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    ({ [Infinity]: Uint8ClampedArray }).Infinity;
FuzzerInjectionPoint(3);
    return Uint8ClampedArray;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1(Uint8ClampedArray));
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(Uint8ClampedArray);
FuzzerInjectionPoint(8);