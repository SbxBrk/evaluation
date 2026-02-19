
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    const v9 = Date();
FuzzerInjectionPoint(5);
    v7 ^ v7;
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3, Uint8ClampedArray, f3(v2, 3916, Uint8ClampedArray));
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);