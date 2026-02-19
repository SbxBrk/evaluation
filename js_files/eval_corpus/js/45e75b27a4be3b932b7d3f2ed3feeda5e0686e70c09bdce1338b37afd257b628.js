
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    Date().concat(v7);
FuzzerInjectionPoint(5);
    return 3916;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f3();
FuzzerInjectionPoint(8);
f3(v11, f3, v11);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);