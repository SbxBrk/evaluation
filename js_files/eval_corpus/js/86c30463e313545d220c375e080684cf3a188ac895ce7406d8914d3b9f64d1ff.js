
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    v1[-1];
FuzzerInjectionPoint(4);
    return Uint8ClampedArray;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(f2, v7, Uint8ClampedArray);
FuzzerInjectionPoint(10);