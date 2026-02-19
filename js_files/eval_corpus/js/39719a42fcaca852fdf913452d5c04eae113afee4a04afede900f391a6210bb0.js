
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 47730 ** [];
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray();
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    v4.length &= v2;
FuzzerInjectionPoint(5);
    return Uint8ClampedArray;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5(f5(f5));
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);