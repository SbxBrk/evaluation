
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    v2[256] *= v2[185];
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f3();
FuzzerInjectionPoint(7);
f3(v8, 3916, 3916);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(v8, 3916, v8);
FuzzerInjectionPoint(10);